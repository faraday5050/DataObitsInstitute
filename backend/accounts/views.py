from rest_framework import generics, permissions, status, viewsets
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from django.db.models import Count, Q
from django.utils import timezone

from core.throttles import LoginRateThrottle, RegisterRateThrottle, PasswordResetRateThrottle
from core.models import Enrollment, LessonProgress, ActivityEvent, AssessmentAttempt
from core.serializers import UserAdminSerializer, EnrollmentSerializer
from .serializers import (
    RegisterSerializer, ProfileUpdateSerializer, PasswordChangeSerializer,
    PasswordResetRequestSerializer, PasswordResetConfirmSerializer
)
from .utils import (
    send_welcome_email, send_verification_email,
    send_password_reset_email, send_password_changed_email
)

from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import MyTokenObtainPairSerializer

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer
    throttle_classes = [LoginRateThrottle]

    
User = get_user_model()


# --- 1. AUTH & PROFILE ---

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegisterSerializer
    throttle_classes = [RegisterRateThrottle]


    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        # Send welcome + verification emails (console in dev)
        try:
            send_welcome_email(user)
            send_verification_email(user)
        except Exception as e:
            print(f"EMAIL ERROR (register): {e}")

        return Response({
            "message": "Account created. Please check your email to verify.",
            "user": {"id": user.id, "username": user.username, "email": user.email}
        }, status=status.HTTP_201_CREATED)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_current_user(request):
    return Response({
        "id": request.user.id,
        "username": request.user.username,
        "full_name": request.user.full_name,
        "email": request.user.email,
        "phone": request.user.phone,
        "location": request.user.location,
        "bio": request.user.bio,
        "avatar": request.user.avatar.url if request.user.avatar else None,
        "avatar_preset": request.user.avatar_preset,
        "role": request.user.role,
        "is_staff": request.user.is_staff,
        "is_verified": request.user.is_verified,
        "theme": request.user.theme,
        "permissions": request.user.permissions,

    })


@api_view(['PATCH'])
@permission_classes([permissions.IsAuthenticated])
def update_profile(request):
    serializer = ProfileUpdateSerializer(
        request.user, data=request.data, partial=True
    )
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Profile updated.", "data": serializer.data})
    return Response(serializer.errors, status=400)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def change_password(request):
    serializer = PasswordChangeSerializer(data=request.data, context={'request': request})
    if serializer.is_valid():
        request.user.set_password(serializer.validated_data['new_password'])
        request.user.save()
        try:
            send_password_changed_email(request.user)
        except Exception as e:
            print(f"EMAIL ERROR (password change): {e}")
        return Response({"message": "Password changed successfully."})
    return Response(serializer.errors, status=400)


from rest_framework.decorators import throttle_classes

@api_view(['POST'])
@permission_classes([permissions.AllowAny])
@throttle_classes([PasswordResetRateThrottle])
def request_password_reset(request):
    serializer = PasswordResetRequestSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=400)

    email = serializer.validated_data['email']
    user = User.objects.filter(email=email).first()

    # Always return 200 for security (don't reveal if email exists)
    if user:
        try:
            send_password_reset_email(user)
        except Exception as e:
            print(f"EMAIL ERROR (password reset): {e}")

    return Response({"message": "If that email exists, a reset link has been sent."})


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def confirm_password_reset(request):
    serializer = PasswordResetConfirmSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=400)

    token = serializer.validated_data['token']
    new_password = serializer.validated_data['new_password']

    user = User.objects.filter(reset_token=token).first()
    if not user:
        return Response({"error": "Invalid reset link."}, status=400)

    if not user.reset_token_expires or user.reset_token_expires < timezone.now():
        return Response({"error": "Reset link has expired. Please request a new one."}, status=400)

    user.set_password(new_password)
    user.reset_token = ""
    user.reset_token_expires = None
    user.save()

    try:
        send_password_changed_email(user)
    except Exception as e:
        print(f"EMAIL ERROR (password reset confirm): {e}")

    return Response({"message": "Password reset successfully. You can now log in."})


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def verify_email(request, token):
    user = User.objects.filter(verification_token=token).first()
    if not user:
        return Response(
            {"error": "This verification link is invalid. Please request a new one from your dashboard."}, 
            status=400
        )

    user.is_verified = True
    user.verification_token = ""
    user.save(update_fields=["is_verified", "verification_token"])
    return Response({"message": "Email verified successfully. You can now access all features."})


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def resend_verification(request):
    if request.user.is_verified:
        return Response({"message": "Email already verified."})
    try:
        send_verification_email(request.user)
        return Response({"message": "Verification email sent."})
    except Exception as e:
        return Response({"error": str(e)}, status=500)


# --- 2. ADMIN STUDENT MANAGEMENT (unchanged logic) ---

class IsOwnerOrInstructor(permissions.IsAuthenticated):
    def has_permission(self, request, view):
        return request.user.is_authenticated and (
            request.user.role in ['owner', 'instructor'] or
            request.user.is_staff or request.user.is_superuser
        )


class StudentManagementViewSet(viewsets.ViewSet):
    permission_classes = [IsOwnerOrInstructor]

    def list(self, request):
        students = User.objects.filter(role='student').annotate(
            enrolled_count=Count('enrollments', distinct=True),
            completed_lessons=Count('progress', filter=Q(progress__status='completed'), distinct=True)
        ).order_by('-date_joined')
        return Response(UserAdminSerializer(students, many=True).data)

    @action(detail=False, methods=['get'])
    def dashboard_stats(self, request):
        return Response({
            "total_students": User.objects.filter(role='student').count(),
            "active_students": User.objects.filter(role='student', is_active=True).count(),
            "total_enrollments": Enrollment.objects.count(),
            "completed_lessons": LessonProgress.objects.filter(status='completed').count(),
        })
    
    @action(detail=True, methods=['get'])
    def profile(self, request, pk=None):
        try:
            student = User.objects.get(id=pk, role='student')
        except User.DoesNotExist:
            return Response({"error": "Student not found"}, status=404)

        enrollments = Enrollment.objects.filter(student=student)
        activity_events = ActivityEvent.objects.filter(user=student).order_by('-created_at')[:10]
        attempts = AssessmentAttempt.objects.filter(student=student)

        return Response({
            "student": {
                "id": student.id, "username": student.username,
                "email": student.email, "full_name": student.full_name,
                "date_joined": student.date_joined,
                "is_active": student.is_active, "is_verified": student.is_verified,
            },
            "enrollments": EnrollmentSerializer(enrollments, many=True).data,
            "recent_activity": [
                {"id": e.id, "action": e.event_type, "created_at": e.created_at}
                for e in activity_events
            ],
            "assessments": [
                {
                    "assessment_title": a.assessment.title if a.assessment else "Unknown",
                    "score": a.score, "passed": a.passed, "submitted_at": a.submitted_at
                } for a in attempts
            ]
        })

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_notifications(request):
    from core.models import Notification
    from core.serializers import NotificationSerializer

    limit = int(request.query_params.get('limit', 10))
    notifs = Notification.objects.filter(user=request.user)[:limit]
    unread_count = Notification.objects.filter(user=request.user, is_read=False).count()

    return Response({
        "unread_count": unread_count,
        "notifications": NotificationSerializer(notifs, many=True).data,
    })


@api_view(['PATCH'])
@permission_classes([permissions.IsAuthenticated])
def mark_notification_read(request, notification_id):
    from core.models import Notification
    try:
        notif = Notification.objects.get(id=notification_id, user=request.user)
        notif.is_read = True
        notif.save(update_fields=["is_read"])
        return Response({"message": "Marked as read."})
    except Notification.DoesNotExist:
        return Response({"error": "Not found."}, status=404)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def mark_all_read(request):
    from core.models import Notification
    Notification.objects.filter(user=request.user, is_read=False).update(is_read=True)
    return Response({"message": "All notifications marked as read."})

from .serializers import CreateAdminSerializer

class AdminManagementViewSet(viewsets.ModelViewSet):
    serializer_class = CreateAdminSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role == 'owner':
            return User.objects.filter(role__in=['owner', 'instructor']).order_by('-date_joined')
        return User.objects.none()

    def list(self, request, *args, **kwargs):
        # We manually build the response to include is_active and is_verified
        admins = self.get_queryset()
        data = []
        for admin in admins:
            data.append({
                "id": admin.id,
                "username": admin.username,
                "email": admin.email,
                "full_name": admin.full_name,
                "admin_title": admin.admin_title,
                "role": admin.role,
                "permissions": admin.permissions,
                "is_active": admin.is_active,
                "is_verified": admin.is_verified,
            })
        return Response(data)

    def create(self, request, *args, **kwargs):
        if request.user.role != 'owner':
            return Response({"error": "Unauthorized"}, status=403)

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        return Response({
            "message": "Admin created.",
            "user": {
                "id": user.id, "username": user.username, "email": user.email,
                "admin_title": user.admin_title, "role": user.role,
                "permissions": user.permissions, "is_verified": user.is_verified,
                "is_active": user.is_active
            }
        }, status=201)

    def partial_update(self, request, *args, **kwargs):
        # Only Super Admin can edit permissions
        if request.user.role != 'owner':
            return Response({"error": "Unauthorized"}, status=403)
            
        admin = self.get_object()
        if 'permissions' in request.data:
            admin.permissions = request.data['permissions']
        if 'admin_title' in request.data:
            admin.admin_title = request.data['admin_title']
        if 'is_active' in request.data:
            admin.is_active = request.data['is_active']
            
        admin.save()
        return Response({"message": "Admin updated successfully."})

    @action(detail=True, methods=['post'])
    def toggle_status(self, request, pk=None):
        if request.user.role != 'owner':
            return Response({"error": "Unauthorized"}, status=403)
        
        admin = self.get_object()
        if admin.role == 'owner':
            return Response({"error": "Cannot suspend the Super Admin."}, status=403)

        admin.is_active = not admin.is_active
        admin.save()
        
        return Response({
            "message": f"Admin {'reactivated' if admin.is_active else 'suspended'} successfully.",
            "is_active": admin.is_active
        })
