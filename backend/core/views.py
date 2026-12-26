from .utils import create_notification, invalidate_dashboard_cache
from rest_framework import viewsets, permissions, status, parsers
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import serializers
from rest_framework.decorators import authentication_classes
from django.shortcuts import get_object_or_404
from django.db.models import Q
import requests
from django.core.cache import cache
from django.conf import settings
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Course, Enrollment, Lesson

import sqlite3
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from django.views.decorators.csrf import csrf_exempt

# --- MODELS ---
from .models import (
    Course, Module, Lesson, Enrollment, Message, ActivityEvent, 
    ModuleAssessment, StudentAnswer, LessonProgress, User, 
    AssessmentAttempt, Question ,  Project, CapstoneSubmission, SubmissionFile  
)

# --- SERIALIZERS (Only import once) ---
from .serializers import (
    CourseSerializer, CourseListSerializer, ModuleSerializer, LessonSerializer,
    MessageSerializer, ActivityEventSerializer, EnrollmentSerializer,
    UserAdminSerializer, StudentDashboardSerializer, NotificationSerializer,
    AdminQuestionSerializer, StudentQuestionSerializer,
    AdminAssessmentSerializer, StudentAssessmentSerializer,
    CourseProgressSerializer,
    ProjectSerializer, CapstoneSubmissionSerializer, PublicCourseSerializer
)




# Custom Permission: Only Owner/Instructors
class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.is_authenticated and request.user.role in ['owner', 'instructor']

@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def health(request):
    return Response({"status": "ok"})

class CourseViewSet(viewsets.ModelViewSet):
    lookup_field = 'slug'
    lookup_url_kwarg = 'slug'
    permission_classes = [IsAdminOrReadOnly]

    def get_serializer_class(self):
        if self.action == 'list':
            return CourseListSerializer
        return CourseSerializer

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and (user.role in ['owner', 'instructor'] or user.is_staff):
            return Course.objects.all().order_by('order')
        return Course.objects.filter(is_published=True).order_by('order')

    def list(self, request, *args, **kwargs):
        is_admin = (
            request.user.is_authenticated and
            (request.user.role in ['owner', 'instructor'] or request.user.is_staff)
        )
        if is_admin:
            queryset = self.filter_queryset(self.get_queryset())
            # Admin needs full modules + lessons to build curricula;
            # CourseSerializer uses slim LessonListSerializer so payload is small
            data = CourseSerializer(queryset, many=True, context={'request': request}).data
            return Response(data)

        cache_key = "course_list_v1"
        cached = cache.get(cache_key)
        if cached is not None:
            resp = Response(cached)
            resp["Cache-Control"] = "private, max-age=300"
            return resp

        queryset = self.filter_queryset(self.get_queryset())
        data = self.get_serializer(queryset, many=True).data
        cache.set(cache_key, data, timeout=300)

        resp = Response(data)
        resp["Cache-Control"] = "private, max-age=300"
        return resp

    def perform_create(self, serializer):
        serializer.save()
        cache.delete("course_list_v1")

    def perform_update(self, serializer):
        serializer.save()
        cache.delete("course_list_v1")

    def perform_destroy(self, instance):
        instance.delete()
        cache.delete("course_list_v1")
        
class ModuleViewSet(viewsets.ModelViewSet):
    queryset = Module.objects.all()
    serializer_class = ModuleSerializer
    permission_classes = [IsAdminOrReadOnly]

class LessonViewSet(viewsets.ModelViewSet):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    permission_classes = [IsAdminOrReadOnly]

# --- Student Actions ---
class EnrollmentViewSet(viewsets.ModelViewSet):
    serializer_class = EnrollmentSerializer
    
    def get_queryset(self):
        user = self.request.user
        # Admins can see all enrollments (so they can delete/toggle them)
        if user.role in ['owner', 'instructor'] or user.is_staff:
            return Enrollment.objects.all()
        # Students only see their own
        return Enrollment.objects.filter(student=user)

    def perform_create(self, serializer):
        # Automatically approve enrollments
        serializer.save(student=self.request.user, is_approved=True)
        
    # Ensure only admins can delete or update enrollments
    def destroy(self, request, *args, **kwargs):
        if request.user.role not in ['owner', 'instructor'] and not request.user.is_staff:
            return Response({"error": "Unauthorized"}, status=403)
        return super().destroy(request, *args, **kwargs)
        
    def partial_update(self, request, *args, **kwargs):
        if request.user.role not in ['owner', 'instructor'] and not request.user.is_staff:
            return Response({"error": "Unauthorized"}, status=403)
        return super().partial_update(request, *args, **kwargs)

@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def complete_lesson(request, lesson_id):
    lesson = get_object_or_404(Lesson, id=lesson_id)

    progress, created = LessonProgress.objects.get_or_create(
        student=request.user,
        lesson=lesson
    )
    progress.status = LessonProgress.Status.COMPLETED
    progress.save()

    try:
        event_type = f"Completed Lesson: {lesson.title}"[:50]
        ActivityEvent.objects.create(
            user=request.user,
            event_type=event_type,
            target_type="lesson",
            target_id=lesson.id
        )
    except Exception as e:
        print(f"ACTIVITY EVENT ERROR (complete_lesson): {e}")
        
    invalidate_dashboard_cache(request.user.id)
    cache.delete(f"student_progress_v1_{request.user.id}")
    return Response({"message": "Lesson completed and logged."})

# --- Messaging ---
from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Q
from .models import Message, User
from .serializers import MessageSerializer

# 1. STUDENT MESSAGING (Student <-> Owner)
class MessageViewSet(viewsets.ModelViewSet):
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # If admin, return ALL messages so they can see everything
        if user.role in ['owner', 'instructor'] or user.is_superuser or user.is_staff:
            return Message.objects.all().order_by('created_at')
        # Student sees only their messages
        return Message.objects.filter(
            Q(sender=user) | Q(receiver=user)
        ).order_by('created_at')

    def create(self, request, *args, **kwargs):
        user = request.user
        content = request.data.get('content')
        receiver_id = request.data.get('receiver_id')

        if not content:
            return Response({"error": "Content required"}, status=400)

        receiver = None
        if user.role == 'student':
            # Student always sends to the admin/owner
            receiver = User.objects.filter(role='owner').first() or User.objects.filter(is_superuser=True).first()
        else:
            # Admin must specify the student
            if not receiver_id:
                return Response({"error": "Admin must provide receiver_id"}, status=400)
            try:
                receiver = User.objects.get(id=receiver_id)
            except User.DoesNotExist:
                return Response({"error": "Student not found"}, status=404)

        message = Message.objects.create(
            sender=user, receiver=receiver, content=content, is_read=False
        )
        return Response(MessageSerializer(message).data, status=201)
    
# --- Admin Dashboard / Analytics ---
from django.db.models import Count
from django.utils import timezone
from datetime import timedelta

@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def admin_analytics(request):
    if request.user.role not in ['owner', 'instructor'] and not request.user.is_superuser:
        return Response({"error": "Unauthorized"}, status=403)
    
    # 1. Get Statistics
    total_students = User.objects.filter(role='student').count()
    total_courses = Course.objects.count()
    total_lessons = Lesson.objects.count()
    
    # Get students active in the last 7 days (based on ActivityEvent)
    last_week = timezone.now() - timedelta(days=7)
    active_students = ActivityEvent.objects.filter(created_at__gte=last_week).values('user').distinct().count()

    # 2. Get Recent Activity (Formatted correctly)
    activities = ActivityEvent.objects.all().order_by('-created_at')[:10]
    activity_data = []
    for act in activities:
        activity_data.append({
            "id": act.id,
            "student_name": act.user.username if act.user else "Unknown",
            "action": act.event_type,
            "created_at": act.created_at
        })

    return Response({
        "stats": {
            "total_students": total_students,
            "total_courses": total_courses,
            "total_lessons": total_lessons,
            "active_students": active_students,
        },
        "recent_activity": activity_data
    })

@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def admin_messages(request):
    if request.user.role not in ['owner', 'instructor'] and not request.user.is_superuser:
        return Response({"error": "Unauthorized"}, status=403)
    
    messages = Message.objects.filter(receiver=request.user).order_by('-created_at')
    return Response(MessageSerializer(messages, many=True).data)

# --- Student Dashboard Data ---
@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def student_dashboard_data(request):
    cache_key = f"student_dashboard_v1_{request.user.id}"
    cached = cache.get(cache_key)
    if cached is not None:
        return Response(cached)

    serializer = StudentDashboardSerializer(request.user)
    data = serializer.data

    cache.set(cache_key, data, timeout=180)  # 3 minutes
    return Response(data)

@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_notifications(request):
    notifs = Notification.objects.filter(user=request.user)[:10]
    return Response(NotificationSerializer(notifs, many=True).data)





import sqlite3
import os
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

# GLOBAL DICTIONARY TO STORE PRIVATE DATABASES
# Format: { user_id: sqlite3.Connection }
USER_DATABASES = {}

import os
from django.conf import settings

USER_DATABASES = {}

def get_user_db(user_id):
    """Retrieves or creates a private database for the specific user."""
    if user_id not in USER_DATABASES:
        # Create a 'sandboxes' folder inside your media directory
        sandbox_dir = os.path.join(settings.MEDIA_ROOT, 'sandboxes')
        os.makedirs(sandbox_dir, exist_ok=True) # Creates the folder if it doesn't exist
        
        db_path = os.path.join(sandbox_dir, f'sandbox_{user_id}.db')
        
        conn = sqlite3.connect(db_path, check_same_thread=False)
        conn.row_factory = sqlite3.Row
        USER_DATABASES[user_id] = conn
        
    return USER_DATABASES[user_id]

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def run_sql_query(request):
    query = request.data.get("query", "").strip()

    if not query:
        return Response({"error": "Query cannot be empty."}, status=400)

    query_upper = query.upper()

    forbidden_keywords = ['PRAGMA', 'ATTACH', 'DETACH', 'VACUUM', 'REINDEX', 'LOAD_EXTENSION']
    if any(kw in query_upper for kw in forbidden_keywords):
        return Response({"error": "This command is not allowed in the sandbox."}, status=403)

    try:
        conn = get_user_db(request.user.id)
        cursor = conn.cursor()
        
        # SPLIT the query into individual statements
        statements = [s.strip() for s in query.split(';') if s.strip()]
        
        final_columns = None
        final_rows = None
        rows_affected = 0

        for statement in statements:
            cursor.execute(statement)
            stmt_upper = statement.upper()

            # If it modifies data, commit it
            if any(cmd in stmt_upper for cmd in ['INSERT', 'UPDATE', 'CREATE', 'DROP', 'DELETE', 'ALTER']):
                conn.commit()
                rows_affected += cursor.rowcount
            
            # If it's a SELECT, store the results
            if stmt_upper.startswith("SELECT") or stmt_upper.startswith("WITH"):
                final_rows = cursor.fetchall()
                if cursor.description:
                    final_columns = [description[0] for description in cursor.description]

        # If the last statement was a SELECT, return the table
        if final_columns:
            data = [list(row) for row in final_rows]
            return Response({
                "columns": final_columns, 
                "rows": data,
                "message": f"Returned {len(data)} rows."
            })
        
        # If it was all INSERT/CREATE commands
        return Response({
            "message": f"Query executed successfully. {rows_affected} rows affected."
        })

    except sqlite3.Error as e:
        print(f"SQL ERROR: {str(e)}")
        return Response({"error": f"SQL Error: {str(e)}"}, status=400)
    except Exception as e:
        print(f"SYSTEM ERROR: {str(e)}")
        return Response({"error": f"An error occurred: {str(e)}"}, status=500)

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def reset_sql_sandbox(request):
    """Allows a user to wipe their private database clean."""
    user_id = request.user.id
    if user_id in USER_DATABASES:
        conn = USER_DATABASES[user_id]
        cursor = conn.cursor()
        
        # Drop all tables in their private DB
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = cursor.fetchall()
        for table in tables:
            cursor.execute(f"DROP TABLE IF EXISTS {table[0]};")
        conn.commit()
        
    return Response({"message": "Your SQL Sandbox has been completely reset."})

# ========================================================
# ASSESSMENTS
# ========================================================

from .serializers import (
    # ... other imports ...
    AdminQuestionSerializer, StudentQuestionSerializer, 
    AdminAssessmentSerializer, StudentAssessmentSerializer
)

# ========================================================
# ASSESSMENTS (Secure Dynamic Logic)
# ========================================================

class AssessmentViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser)


    def get_queryset(self):
        queryset = ModuleAssessment.objects.all()
        module_id = self.request.query_params.get('module')
        if module_id:
            queryset = queryset.filter(module_id=module_id)
        return queryset

    def get_serializer_class(self):
        if self.request.user.role in ['owner', 'instructor'] or self.request.user.is_superuser:
            return AdminAssessmentSerializer
        return StudentAssessmentSerializer

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        module = instance.module
        user = request.user
        
        # 1. CHECK PAYMENT STATUS FIRST
        enrollment = Enrollment.objects.filter(student=user, course=module.course).first()
        is_paid = enrollment.is_paid if enrollment else False

        # If not paid, the assessment is LOCKED, no matter what.
        if not is_paid:
            serializer = self.get_serializer(instance)
            data = serializer.data
            data['is_unlocked'] = False
            return Response(data)
        
        # 2. Check previous modules
        previous_modules = Module.objects.filter(course=module.course, order__lt=module.order)
        previous_complete = True
        for pm in previous_modules:
            total_l = Lesson.objects.filter(module=pm).count()
            comp_l = LessonProgress.objects.filter(student=user, lesson__module=pm, status='completed').count()
            if total_l > 0 and comp_l < total_l:
                previous_complete = False
                break
            prev_assessments = ModuleAssessment.objects.filter(module=pm)
            for pa in prev_assessments:
                # Check both quizzes and practicals
                if pa.assessment_type == 'quiz':
                    if not AssessmentAttempt.objects.filter(student=user, assessment=pa, passed=True).exists():
                        previous_complete = False
                        break
                else:
                    sub = AssignmentSubmission.objects.filter(student=user, assessment=pa, status='graded').first()
                    if not (sub and sub.score is not None and sub.score >= pa.passing_score):
                        previous_complete = False
                        break

        # 3. Check current module lessons
        total_lessons = Lesson.objects.filter(module=module).count()
        completed_lessons = LessonProgress.objects.filter(student=user, lesson__module=module, status='completed').count()
        lessons_done = (total_lessons > 0 and completed_lessons == total_lessons)

        is_unlocked = previous_complete and lessons_done

        serializer = self.get_serializer(instance)
        data = serializer.data
        data['is_unlocked'] = is_unlocked

        return Response(data)

class QuestionViewSet(viewsets.ModelViewSet):
    queryset = Question.objects.all()
    serializer_class = AdminQuestionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        assessment_id = self.request.data.get('assessment')
        serializer.save(assessment_id=assessment_id)

@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def submit_assessment(request, assessment_id):
    assessment = get_object_or_404(ModuleAssessment, id=assessment_id)
    
    answers = request.data.get("answers", {}) 
    
    score = 0
    total_points = 0
    
    # Create the new attempt record
    attempt = AssessmentAttempt.objects.create(student=request.user, assessment=assessment, score=0, passed=False)

    for question in assessment.questions.all():
        total_points += question.points
        
        # SAFE COMPARISON: Remove spaces and make lowercase
        student_answer = str(answers.get(str(question.id), "")).strip().lower()
        correct_answer = str(question.correct_answer).strip().lower()
        
        is_correct = (student_answer == correct_answer)
        if is_correct:
            score += question.points
            
        StudentAnswer.objects.create(
            attempt=attempt, 
            question=question, 
            response=student_answer, 
            is_correct=is_correct
        )

    percentage = round((score / total_points) * 100) if total_points > 0 else 0
    passed = percentage >= assessment.passing_score

    attempt.score = percentage
    attempt.passed = passed
    attempt.save()

    if passed:
        create_notification(
            user=request.user,
            notification_type="assessment_passed",
            title=f"Assessment passed! 🎯",
            message=f"You scored {percentage}% on '{assessment.title}' in {assessment.module.course.title}.",
            target_url=f"/app/assessments/{assessment.module.id}",
        )
    else:
        create_notification(
            user=request.user,
            notification_type="assessment_failed",
            title=f"Assessment attempt: {percentage}%",
            message=f"You scored {percentage}% on '{assessment.title}'. Try again to pass!",
            target_url=f"/app/assessments/{assessment.module.id}",
        )

    if passed:
        ActivityEvent.objects.create(
            user=request.user, 
            event_type=f"Passed Assessment: {assessment.title}", 
            target_type="assessment", 
            target_id=assessment.id
        )
    invalidate_dashboard_cache(request.user.id)
    cache.delete(f"student_progress_v1_{request.user.id}")
    return Response({
        "score": percentage, 
        "passed": passed, 
        "passing_score": assessment.passing_score,
    })

@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_lesson_with_progress(request, lesson_id):
    try:
        lesson = Lesson.objects.get(id=lesson_id)
        
        # 1. CHECK PAYMENT STATUS
        enrollment = Enrollment.objects.filter(
            student=request.user, 
            course=lesson.module.course
        ).first()
        is_paid = enrollment.is_paid if enrollment else False

        # 2. FREE LESSON LOGIC (Strictly first 3 lessons in the first module)
        is_first_module = lesson.module.order == 1
        
        # Only run this check if it's the first module
        is_free_lesson = False
        if is_first_module:
            # Get all lessons in this module, sorted by 'order' then 'id'
            module_lessons = list(
                Lesson.objects.filter(module=lesson.module)
                .order_by('order', 'id')
                .values_list('id', flat=True)
            )
            
            # Find the index of the current lesson
            try:
                lesson_index = module_lessons.index(lesson.id)
                # If it's the 1st, 2nd, or 3rd lesson (index 0, 1, or 2), it's free
                is_free_lesson = lesson_index < 3
            except ValueError:
                is_free_lesson = False

        if not is_paid and not is_free_lesson:
            return Response(
                {"error": "Payment required to access this lesson. Please upgrade."},
                status=403
            )

        # 3. FETCH PROGRESS
        is_completed = LessonProgress.objects.filter(
            student=request.user, 
            lesson=lesson, 
            status='completed'
        ).exists()
        
        data = LessonSerializer(lesson, context={'request': request}).data
        data['is_completed'] = is_completed
        return Response(data)
        
    except Lesson.DoesNotExist:
        return Response({"error": "Lesson not found"}, status=404)

@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_completed_lessons(request):
    completed = LessonProgress.objects.filter(
        student=request.user, 
        status='completed'
    ).values_list('lesson_id', flat=True)
    
    return Response(list(completed))


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_passed_assessments(request):
    """Returns IDs of assessments the current user has passed."""
    passed_quiz_ids = list(
        AssessmentAttempt.objects
        .filter(student=request.user, passed=True)
        .values_list('assessment_id', flat=True)
        .distinct()
    )

    passed_practical_ids = []
    practicals = (
        AssignmentSubmission.objects
        .filter(student=request.user, status='graded')
        .select_related('assessment')
    )
    for sub in practicals:
        if sub.score is not None and sub.score >= sub.assessment.passing_score:
            passed_practical_ids.append(sub.assessment_id)

    return Response({
        "passed_assessment_ids": list(set(passed_quiz_ids + passed_practical_ids))
    })


import requests
import time
import uuid
from django.conf import settings
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Course, Enrollment
from .utils import create_notification, invalidate_dashboard_cache

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def initialize_payment(request):
    course_id = request.data.get("course_id")
    if not course_id:
        return Response({"error": "Course ID is required"}, status=400)

    course = get_object_or_404(Course, id=course_id)
    
    if course.price <= 0:
        return Response({"error": "This course is free."}, status=400)

    enrollment = Enrollment.objects.filter(student=request.user, course=course).first()
    if enrollment and enrollment.is_paid:
        return Response({"message": "Already paid", "is_paid": True})

    url = "https://api.paystack.co/transaction/initialize"
    headers = {
        "Authorization": f"Bearer {settings.PAYSTACK_SECRET_KEY}",
        "Content-Type": "application/json",
    }
    
    email = request.user.email if request.user.email else f"user{request.user.id}@dataobits.com"
    
    # CRITICAL FIX: DO NOT SEND A REFERENCE. 
    # Let Paystack generate it to guarantee uniqueness.
    data = {
        "email": email,
        "amount": int(course.price * 100), # Paystack uses kobo
        "metadata": {
            "course_id": int(course.id),
            "student_id": int(request.user.id)
        }
    }

    try:
        response = requests.post(url, json=data, headers=headers)
        res_data = response.json()

        if res_data.get("status") is True:
            return Response({
                "access_code": res_data["data"]["access_code"],
                "reference": res_data["data"]["reference"]
            })
        
        return Response({"error": res_data.get("message", "Failed to initialize")}, status=400)
        
    except Exception as e:
        return Response({"error": str(e)}, status=500)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def verify_payment(request):
    reference = request.data.get("reference")
    if not reference:
        return Response({"error": "Reference is required"}, status=400)

    url = f"https://api.paystack.co/transaction/verify/{reference}"
    headers = {"Authorization": f"Bearer {settings.PAYSTACK_SECRET_KEY}"}

    try:
        response = requests.get(url, headers=headers)
        res_data = response.json()
    except Exception as e:
        return Response({"error": "Network error"}, status=500)

    if not res_data.get("status") or res_data["data"]["status"] != "success":
        return Response({"error": "Payment not successful"}, status=400)

    # Extract metadata
    data = res_data["data"]
    metadata = data.get("metadata") or {}
    course_id = metadata.get("course_id")
    student_id = metadata.get("student_id")

    if not course_id:
        # Fallback
        course_id = request.data.get("course_id")

    if not course_id:
        return Response({"error": "Could not determine course"}, status=400)

    try:
        course = Course.objects.get(id=course_id)
    except Course.DoesNotExist:
        return Response({"error": "Course not found"}, status=404)

    enrollment, created = Enrollment.objects.get_or_create(
        student=request.user, course=course
    )
    enrollment.is_paid = True
    enrollment.payment_reference = reference
    enrollment.payment_status = "success"
    enrollment.save()

    try:
        create_notification(
            user=request.user,
            notification_type="payment_success",
            title="Payment successful 💰",
            message=f"You're now enrolled in '{course.title}'. Full access unlocked.",
            target_url=f"/app/courses/{course.slug}",
        )
    except Exception as e:
        print(f"PAYMENT NOTIFICATION ERROR: {e}")

    invalidate_dashboard_cache(request.user.id)
    cache.delete(f"student_progress_v1_{request.user.id}")
    return Response({"message": "Payment verified. Access granted."})


import hmac
import hashlib
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json

@csrf_exempt
def paystack_webhook(request):
    if request.method == 'POST':
        print("=" * 60)
        print("🔔 WEBHOOK RECEIVED")
        
        # 1. Signature check
        paystack_signature = request.headers.get('x-paystack-signature')
        secret = settings.PAYSTACK_SECRET_KEY.encode('utf-8')
        hash = hmac.new(secret, request.body, hashlib.sha512).hexdigest()
        
        print(f"🔔 Signature match: {hash == paystack_signature}")
        
        if hash != paystack_signature:
            print("🔔 ❌ INVALID SIGNATURE")
            return HttpResponse(status=401)

        # 2. Parse event
        event = json.loads(request.body)
        print(f"🔔 Event type: {event.get('event')}")
        
        if event.get('event') == 'charge.success':
            data = event['data']
            metadata = data.get('metadata', {}) or {}
            
            course_id = metadata.get('course_id')
            student_id = metadata.get('student_id')
            
            print(f"🔔 Metadata: course_id={course_id}, student_id={student_id}")
            print(f"🔔 Reference: {data.get('reference')}")

            if course_id and student_id:
                try:
                    enrollment, created = Enrollment.objects.get_or_create(
                        student_id=student_id, 
                        course_id=course_id
                    )
                    enrollment.is_paid = True
                    enrollment.payment_reference = data.get('reference')
                    enrollment.payment_status = "success"
                    enrollment.save()

                    # Notify the student
                    try:
                        student_user = User.objects.get(id=student_id)
                        target_course = Course.objects.get(id=course_id)
                        create_notification(
                            user=student_user,
                            notification_type="payment_success",
                            title="Payment successful 💰",
                            message=f"Payment confirmed for '{target_course.title}'.",
                            target_url=f"/app/courses/{target_course.slug}",
                        )
                    except Exception as e:
                        print(f"WEBHOOK NOTIFICATION ERROR: {e}")
                    
                    print(f"🔔 ✅ SUCCESS: {'Created' if created else 'Updated'} enrollment for student {student_id}, course {course_id}")
                except Exception as e:
                    print(f"🔔 ❌ DB ERROR: {str(e)}")
            else:
                print(f"🔔 ❌ MISSING METADATA")

        print("=" * 60)
        return HttpResponse(status=200)
    return HttpResponse(status=405)
# ========================================================
# STUDENT MANAGEMENT (Admin Only)
# ========================================================
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated

class IsOwnerOrInstructor(IsAuthenticated):
    def has_permission(self, request, view):
        # Allow if role is owner/instructor OR if they are a staff/superuser
        return request.user.is_authenticated and (
            request.user.role in ['owner', 'instructor'] or 
            request.user.is_staff or 
            request.user.is_superuser
        )

class StudentManagementViewSet(viewsets.ViewSet):
    permission_classes = [IsOwnerOrInstructor]

    def list(self, request):
        """Returns list of all students with their enrolment counts."""
        students = User.objects.filter(role='student').annotate(
            enrolled_count=Count('enrollments', distinct=True),
            completed_lessons=Count('progress', filter=Q(progress__status='completed'), distinct=True)
        ).order_by('-date_joined')
        serializer = UserAdminSerializer(students, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def dashboard_stats(self, request):
        """Returns the top-level metrics for the Student Overview Dashboard."""
        total_students = User.objects.filter(role='student').count()
        active_students = User.objects.filter(role='student', is_active=True).count()
        total_enrollments = Enrollment.objects.count()
        completed_lessons = LessonProgress.objects.filter(status='completed').count()

        return Response({
            "total_students": total_students,
            "active_students": active_students,
            "total_enrollments": total_enrollments,
            "completed_lessons": completed_lessons,
        })

    @action(detail=True, methods=['get'])
    def profile(self, request, pk=None):
        try:
            student = User.objects.get(id=pk, role='student')
        except User.DoesNotExist:
            return Response({"error": "Student not found"}, status=404)

        enrollments = Enrollment.objects.filter(student=student)
        
        # Fetch recent activity
        activity_events = ActivityEvent.objects.filter(user=student).order_by('-created_at')[:10]
        activity_data = []
        for event in activity_events:
            activity_data.append({
                "id": event.id,
                "action": event.event_type, # Mapping 'event_type' to 'action'
                "created_at": event.created_at
            })

        # Fetch assessments
        attempts = AssessmentAttempt.objects.filter(student=student)
        assessment_data = []
        for attempt in attempts:
            # Safely get the title, in case the assessment was deleted
            title = attempt.assessment.title if attempt.assessment else "Unknown Assessment"
            assessment_data.append({
                "assessment_title": title,
                "score": attempt.score,
                "passed": attempt.passed,
                "submitted_at": attempt.submitted_at
            })

        return Response({
            "student": {
                "id": student.id,
                "username": student.username,
                "full_name": student.full_name,
                "email": student.email,
                "date_joined": student.date_joined,
                "is_active": student.is_active,
            },
            # This now uses the updated Serializer to correctly pass the 'id' and 'is_paid' fields
            "enrollments": EnrollmentSerializer(enrollments, many=True).data, 
            "recent_activity": activity_data,
            "assessments": assessment_data
        })

@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_or_create_assessment(request, module_id):
    try:
        module = Module.objects.get(id=module_id)
    except Module.DoesNotExist:
        return Response({"error": "Module not found"}, status=404)

    assessment = ModuleAssessment.objects.filter(module=module).first()
    
    if not assessment:
        return Response({"error": "No assessment created for this module yet."}, status=404)

    # If the user is a student, send the safe version. If admin, send the full version.
    if request.user.role in ['owner', 'instructor'] or request.user.is_superuser:
        serializer = AdminAssessmentSerializer(assessment)
    else:
        serializer = StudentAssessmentSerializer(assessment)
        
    return Response(serializer.data)

@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def create_assessment_for_module(request, module_id):
    if request.user.role not in ['owner', 'instructor'] and not request.user.is_superuser:
        return Response({"error": "Unauthorized"}, status=403)

    try:
        module = Module.objects.get(id=module_id)
    except Module.DoesNotExist:
        return Response({"error": "Module not found"}, status=404)

    # Since it's a OneToOneField, this will only ever return ONE or create ONE
    assessment, created = ModuleAssessment.objects.get_or_create(
        module=module,
        defaults={
            "title": f"{module.title} Assessment",
            "passing_score": 70,
            "time_limit_minutes": 30
        }
    )

    return Response(AdminAssessmentSerializer(assessment).data)

@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_user_attempts(request, assessment_id):
    attempts = AssessmentAttempt.objects.filter(student=request.user, assessment_id=assessment_id).order_by('-submitted_at')
    data = []
    for a in attempts:
        data.append({
            "score": a.score,
            "passed": a.passed,
            "passing_score": a.assessment.passing_score
        })
    return Response(data)

@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_student_progress(request):
    cache_key = f"student_progress_v1_{request.user.id}"
    cached = cache.get(cache_key)
    if cached is not None:
        return Response(cached)

    enrolled_courses = Course.objects.filter(enrollments__student=request.user)
    serializer = CourseProgressSerializer(enrolled_courses, many=True, context={'request': request})
    data = serializer.data

    cache.set(cache_key, data, timeout=180)  # 3 minutes
    return Response(data)

# ========================================================
# CAPSTONE SUBMISSIONS
# ========================================================

class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser)



class CapstoneSubmissionViewSet(viewsets.ModelViewSet):
    serializer_class = CapstoneSubmissionSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser)

    def get_queryset(self):
        user = self.request.user
        if user.role in ['owner', 'instructor'] or user.is_staff:
            return CapstoneSubmission.objects.all().order_by('-submitted_at')
        return CapstoneSubmission.objects.filter(student=user)

    def create(self, request, *args, **kwargs):
        project_id = request.data.get('project_id')
        files = request.FILES.getlist('files')

        if not project_id or not files:
            return Response({"error": "Project ID and at least one file are required"}, status=400)

        project = get_object_or_404(Project, id=project_id)

        # Delete old submission to allow resubmission
        CapstoneSubmission.objects.filter(student=request.user, project=project).delete()

        # Create the parent submission
        submission = CapstoneSubmission.objects.create(student=request.user, project=project)

        # Attach all files
        for f in files:
            SubmissionFile.objects.create(submission=submission, file=f)

        create_notification(
            user=request.user,
            notification_type="capstone_submitted",
            title="Capstone submitted",
            message=f"You submitted {len(files)} files for '{project.title}'.",
            target_url=f"/app/capstone/{project.id}", # <-- CHANGED TO project.id
        )
        cache.delete(f"student_progress_v1_{request.user.id}")
        return Response(CapstoneSubmissionSerializer(submission, context={'request': request}).data, status=201)

    @action(detail=True, methods=['patch'])
    def grade(self, request, pk=None):
        if request.user.role not in ['owner', 'instructor'] and not request.user.is_staff:
            return Response({"error": "Only instructors can grade."}, status=403)

        submission = self.get_object()
        score = request.data.get('score')
        feedback = request.data.get('feedback')

        if score is not None: submission.score = score
        if feedback is not None: submission.feedback = feedback
        
        submission.status = CapstoneSubmission.Status.GRADED
        submission.graded_at = timezone.now()
        submission.save()

        create_notification(
            user=submission.student,
            notification_type="capstone_graded",
            title="Capstone graded! 🏆",
            message=f"Your '{submission.project.title}' submission has been graded. Score: {submission.score}",
            target_url=f"/app/capstone/{submission.project.id}", # <-- CHANGED TO project.id
        )

        # --- INSTANT CERTIFICATE GENERATION ---
        if submission.score is not None and submission.score >= 70:
            from .models import Certificate
            from .certificate_generator import generate_certificate_pdf
            from .serializers import CourseProgressSerializer
            from datetime import datetime
            import time

            course = submission.project.course
            serializer = CourseProgressSerializer(course, context={'request': request})
            progress_data = serializer.data

            # Check if progress >= 85%
            if progress_data.get('progress_percentage', 0) >= 85:
                existing_cert = Certificate.objects.filter(student=submission.student, course=course).first()
                
                if not existing_cert:
                    year = datetime.now().year
                    raw_name = submission.student.full_name or submission.student.username
                    first_name = raw_name.split()[0].upper()
                    first_name = ''.join(c for c in first_name if c.isalnum())[:10] or "STUDENT"
                    unique_suffix = str(int(time.time()))[-6:]
                    cert_id = f"DOI-{year}-{first_name}-{unique_suffix}"

                    try:
                        new_cert = Certificate.objects.create(
                            student=submission.student,
                            course=course,
                            certificate_id=cert_id
                        )
                        generate_certificate_pdf(new_cert)
                        print(f"INSTANT CERT GENERATED FOR {submission.student.username}")
                    except Exception as e:
                        print(f"INSTANT CERT FAILED: {e}")
                        Certificate.objects.filter(certificate_id=cert_id).delete()

        cache.delete(f"student_progress_v1_{submission.student.id}")
        return Response(CapstoneSubmissionSerializer(submission, context={'request': request}).data)

    @action(detail=True, methods=['post'], url_path='force-issue-certificate')
    def force_issue_certificate(self, request, pk=None):
        """Admin manual override to issue a certificate regardless of progress/score."""
        if request.user.role not in ['owner', 'instructor'] and not request.user.is_staff:
            return Response({"error": "Only instructors can issue certificates."}, status=403)

        submission = self.get_object()
        course = submission.project.course
        
        from .models import Certificate
        from .certificate_generator import generate_certificate_pdf
        from datetime import datetime
        import time

        # Check if it already exists
        existing_cert = Certificate.objects.filter(student=submission.student, course=course).first()
        if existing_cert and existing_cert.file:
            return Response({"message": "Certificate already exists for this student.", "certificate_id": existing_cert.certificate_id})

        year = datetime.now().year
        raw_name = submission.student.full_name or submission.student.username
        first_name = raw_name.split()[0].upper()
        first_name = ''.join(c for c in first_name if c.isalnum())[:10] or "STUDENT"
        unique_suffix = str(int(time.time()))[-6:]
        cert_id = f"DOI-{year}-{first_name}-{unique_suffix}"

        try:
            new_cert = Certificate.objects.create(
                student=submission.student,
                course=course,
                certificate_id=cert_id
            )
            generate_certificate_pdf(new_cert)
            
            # Notify student
            create_notification(
                user=submission.student,
                notification_type="welcome",
                title="Certificate Issued! 🎓",
                message=f"Your certificate for '{course.title}' has been manually issued by the admin.",
                target_url="/app/certificates",
            )
            return Response({"message": "Certificate successfully issued.", "certificate_id": cert_id})
        except Exception as e:
            Certificate.objects.filter(certificate_id=cert_id).delete()
            return Response({"error": str(e)}, status=500)

from .models import Resource
from rest_framework import parsers

class ResourceViewSet(viewsets.ModelViewSet):
    queryset = Resource.objects.all().order_by('-uploaded_at')
    permission_classes = [permissions.IsAuthenticated]
    
    # We need to serialize this manually or create a simple serializer.
    # Let's add a quick inline serializer for speed.
    def get_serializer_class(self):
        from rest_framework import serializers
        
        class ResourceSerializer(serializers.ModelSerializer):
            class Meta:
                model = Resource
                fields = '__all__'
        
        return ResourceSerializer

    # Allow multipart/form-data for file uploads
    parser_classes = (parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser)

import time
import uuid



# --- THE GATEKEEPER (Update this existing view) ---
@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_lesson_with_progress(request, lesson_id):
    try:
        lesson = Lesson.objects.get(id=lesson_id)
        
        # 1. CHECK PAYMENT STATUS
        enrollment = Enrollment.objects.filter(student=request.user, course=lesson.module.course).first()
        is_paid = enrollment.is_paid if enrollment else False

        # 2. FREE LESSON LOGIC
        # Check if this is in the FIRST module, and is lesson 1, 2, or 3
        is_first_module = lesson.module.order == 1
        is_free_lesson = is_first_module and lesson.order <= 3

        if not is_paid and not is_free_lesson:
            return Response(
                {"error": "Payment required to access this lesson. Please upgrade."},
                status=403
            )

        # 3. FETCH PROGRESS
        is_completed = LessonProgress.objects.filter(
            student=request.user, 
            lesson=lesson, 
            status='completed'
        ).exists()
        
        data = LessonSerializer(lesson, context={'request': request}).data
        data['is_completed'] = is_completed
        return Response(data)
        
    except Lesson.DoesNotExist:
        return Response({"error": "Lesson not found"}, status=404)

from django.conf import settings

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_paystack_public_key(request):
    return Response({"public_key": settings.PAYSTACK_PUBLIC_KEY})

import hmac
import hashlib
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json

@csrf_exempt
def paystack_webhook(request):
    if request.method == 'POST':
        print("=" * 60)
        print("🔔 WEBHOOK RECEIVED")
        
        # 1. Signature check
        paystack_signature = request.headers.get('x-paystack-signature')
        secret = settings.PAYSTACK_SECRET_KEY.encode('utf-8')
        hash = hmac.new(secret, request.body, hashlib.sha512).hexdigest()
        
        print(f"🔔 Signature match: {hash == paystack_signature}")
        
        if hash != paystack_signature:
            print("🔔 ❌ INVALID SIGNATURE")
            return HttpResponse(status=401)

        # 2. Parse event
        event = json.loads(request.body)
        print(f"🔔 Event type: {event.get('event')}")
        
        if event.get('event') == 'charge.success':
            data = event['data']
            metadata = data.get('metadata', {}) or {}
            
            course_id = metadata.get('course_id')
            student_id = metadata.get('student_id')
            
            print(f"🔔 Metadata: course_id={course_id}, student_id={student_id}")
            print(f"🔔 Reference: {data.get('reference')}")

            if course_id and student_id:
                try:
                    enrollment, created = Enrollment.objects.get_or_create(
                        student_id=student_id, 
                        course_id=course_id
                    )
                    enrollment.is_paid = True
                    enrollment.payment_reference = data.get('reference')
                    enrollment.payment_status = "success"
                    enrollment.save()

                    # Notify the student
                    try:
                        student_user = User.objects.get(id=student_id)
                        target_course = Course.objects.get(id=course_id)
                        create_notification(
                            user=student_user,
                            notification_type="payment_success",
                            title="Payment successful 💰",
                            message=f"Payment confirmed for '{target_course.title}'.",
                            target_url=f"/app/courses/{target_course.slug}",
                        )
                    except Exception as e:
                        print(f"WEBHOOK NOTIFICATION ERROR: {e}")
                    
                    print(f"🔔 ✅ SUCCESS: {'Created' if created else 'Updated'} enrollment for student {student_id}, course {course_id}")
                except Exception as e:
                    print(f"🔔 ❌ DB ERROR: {str(e)}")
            else:
                print(f"🔔 ❌ MISSING METADATA")

        print("=" * 60)
        return HttpResponse(status=200)
    return HttpResponse(status=405)

# --- PUBLIC LANDING PAGE COURSES ---
from django.core.cache import cache

# --- PUBLIC LANDING PAGE COURSES ---
@api_view(["GET"])
@authentication_classes([])          # <- prevents 401 from stale/invalid tokens
@permission_classes([permissions.AllowAny])
def public_courses(request):
    cached = cache.get("public_courses_v1")
    if cached is not None:
        response = Response(cached)
        response["Cache-Control"] = "public, max-age=600"
        return response

    courses = Course.objects.filter(is_published=True).order_by('-id')[:3]
    data = PublicCourseSerializer(courses, many=True).data

    cache.set("public_courses_v1", data, timeout=600)  # 10 minutes

    response = Response(data)
    response["Cache-Control"] = "public, max-age=600"
    return response

# ========================================================
# LESSON RESOURCE MANAGEMENT
# ========================================================
from .models import LessonResource
from .serializers import LessonResourceSerializer
from rest_framework import parsers

class LessonResourceViewSet(viewsets.ModelViewSet):
    serializer_class = LessonResourceSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser)

    def get_queryset(self):
        # Filter by lesson if a lesson query param is provided
        lesson_id = self.request.query_params.get('lesson')
        if lesson_id:
            return LessonResource.objects.filter(lesson_id=lesson_id)
        return LessonResource.objects.all()

    def perform_create(self, serializer):
        # When creating, the instructor must send the lesson ID in the request body
        lesson_id = self.request.data.get('lesson')
        if not lesson_id:
            raise serializers.ValidationError({"lesson": "Lesson ID is required."})
        
        lesson = get_object_or_404(Lesson, id=lesson_id)
        serializer.save(lesson=lesson)

# ========================================================
# ASSIGNMENT SUBMISSIONS (Practical Uploads)
# ========================================================
from .models import AssignmentSubmission
from .serializers import AssignmentSubmissionSerializer
from rest_framework import parsers
from django.utils import timezone

class AssignmentSubmissionViewSet(viewsets.ModelViewSet):
    serializer_class = AssignmentSubmissionSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser)

    def get_queryset(self):
        user = self.request.user
        queryset = AssignmentSubmission.objects.all()
        
        # Filter strictly by assessment
        assessment_id = self.request.query_params.get('assessment')
        if assessment_id:
            queryset = queryset.filter(assessment_id=assessment_id)

        if user.role in ['owner', 'instructor'] or user.is_staff:
            return queryset.order_by('-submitted_at')
        return queryset.filter(student=user).order_by('-submitted_at')

    def create(self, request, *args, **kwargs):
        assessment_id = request.data.get('assessment')
        file_obj = request.FILES.get('file')

        if not assessment_id or not file_obj:
            return Response({"error": "Assessment ID and File are required"}, status=400)

        assessment = get_object_or_404(ModuleAssessment, id=assessment_id)

        # CRITICAL FIX: Only delete submissions for THIS specific assessment, not all
        AssignmentSubmission.objects.filter(student=request.user, assessment=assessment).delete()

        submission = AssignmentSubmission.objects.create(
            student=request.user, 
            assessment=assessment, 
            file=file_obj,
            status=AssignmentSubmission.Status.PENDING,
            score=None,
            feedback=""
        )
        
        create_notification(
            user=request.user,
            notification_type="capstone_submitted",
            title="Assignment Submitted",
            message=f"Your submission for '{assessment.title}' is awaiting review.",
            target_url="/app/assessments",
        )

        cache.delete(f"student_progress_v1_{submission.student.id}")
        return Response(AssignmentSubmissionSerializer(submission, context={'request': request}).data, status=201)

    def partial_update(self, request, *args, **kwargs):
        # Only instructors can grade
        if request.user.role not in ['owner', 'instructor'] and not request.user.is_staff:
            return Response({"error": "Only instructors can grade."}, status=403)

        submission = self.get_object()
        score = request.data.get('score')
        feedback = request.data.get('feedback')
        status = request.data.get('status')

        if score is not None: submission.score = score
        if feedback is not None: submission.feedback = feedback
        if status is not None: submission.status = status
        
        if submission.status == 'graded':
            submission.graded_at = timezone.now()

        submission.save()

        create_notification(
            user=submission.student,
            notification_type="capstone_graded",
            title="Assignment Graded 🎯",
            message=f"Your '{submission.assessment.title}' has been graded. Score: {submission.score}",
            target_url="/app/assessments",
        )
        cache.delete(f"student_progress_v1_{submission.student.id}")
        return Response(AssignmentSubmissionSerializer(submission, context={'request': request}).data)


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def payment_history(request):
    # Fetch enrollments where the student has actually paid
    paid_enrollments = Enrollment.objects.filter(
        student=request.user, 
        is_paid=True
    ).select_related('course').order_by('-enrolled_at')

    data = []
    for enrollment in paid_enrollments:
        data.append({
            "id": enrollment.id,
            "course_title": enrollment.course.title,
            "course_slug": enrollment.course.slug,
            "amount": enrollment.course.price, # Assuming price is the amount paid
            "reference": enrollment.payment_reference,
            "status": enrollment.payment_status,
            "date": enrollment.enrolled_at,
        })
    
    return Response(data)

# ========================================================
# LEARNING SESSIONS (1-on-1 Mentorship)
# ========================================================
from .models import LearningSession, SessionMessage
from .serializers import LearningSessionSerializer, SessionMessageSerializer
from rest_framework import parsers

class LearningSessionViewSet(viewsets.ModelViewSet):
    serializer_class = LearningSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser)

    def get_queryset(self):
        user = self.request.user
        if user.role in ['owner', 'instructor'] or user.is_staff:
            return LearningSession.objects.all().order_by('-created_at')
        return LearningSession.objects.filter(student=user).order_by('-created_at')

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Save the session
        session = serializer.save(student=request.user, status=LearningSession.Status.PENDING)
        
        # Handle many-to-many lessons
        lessons = request.data.getlist('lessons') if hasattr(request.data, 'getlist') else request.data.get('lessons', [])
        if lessons:
            session.lessons.set(lessons)

        # Notify Admin
        admins = User.objects.filter(role__in=['owner', 'instructor'])
        for admin in admins:
            create_notification(
                user=admin,
                notification_type="welcome",
                title="New Session Request",
                message=f"{request.user.username} requested a session: {session.title}",
                target_url="/app/faraday-secure-domain/sessions"
            )

        return Response(serializer.data, status=201)

    @action(detail=True, methods=['patch'])
    def manage_session(self, request, pk=None):
        if request.user.role not in ['owner', 'instructor'] and not request.user.is_staff:
            return Response({"error": "Unauthorized"}, status=403)

        session = self.get_object()
        action_type = request.data.get('action')
        
        if action_type == 'approve':
            session.status = LearningSession.Status.APPROVED
            session.proposed_datetime = None
            # Save the link if provided
            if 'meeting_link' in request.data:
                session.meeting_link = request.data.get('meeting_link')
        
        elif action_type == 'decline':
            session.status = LearningSession.Status.DECLINED
        
        elif action_type == 'reschedule':
            session.status = LearningSession.Status.RESCHEDULED
            session.proposed_datetime = request.data.get('proposed_datetime')
        
        elif action_type == 'link':
            # Handle the case where the admin only sends the link
            if 'meeting_link' in request.data:
                session.meeting_link = request.data.get('meeting_link')
        
        if 'admin_notes' in request.data:
            session.admin_notes = request.data.get('admin_notes')

        session.save()

        create_notification(
            user=session.student,
            notification_type="welcome",
            title=f"Session Update: {session.title}",
            message=f"Your session status is now: {session.get_status_display()}",
            target_url="/app/learning-sessions"
        )

        return Response(LearningSessionSerializer(session, context={'request': request}).data)
    
        # Notify Student
        create_notification(
            user=session.student,
            notification_type="welcome",
            title=f"Session Update: {session.title}",
            message=f"Your session status is now: {session.get_status_display()}",
            target_url="/app/learning-sessions"
        )

        return Response(LearningSessionSerializer(session, context={'request': request}).data)


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def respond_to_reschedule(request, session_id):
    session = get_object_or_404(LearningSession, id=session_id, student=request.user)
    if session.status != LearningSession.Status.RESCHEDULED:
        return Response({"error": "This session is not pending reschedule."}, status=400)
    
    response_type = request.data.get('response')
    if response_type == 'accept':
        session.status = LearningSession.Status.APPROVED
        session.preferred_datetime = session.proposed_datetime
        session.proposed_datetime = None
    elif response_type == 'decline':
        session.status = LearningSession.Status.DECLINED
    
    session.save()

    # Notify Admin
    admins = User.objects.filter(role__in=['owner', 'instructor'])
    for admin in admins:
        create_notification(
            user=admin,
            notification_type="welcome",
            title="Reschedule Response",
            message=f"{request.user.username} responded to the proposed time for '{session.title}'",
            target_url="/app/faraday-secure-domain/sessions"
        )

    return Response({"message": "Response submitted.", "status": session.status})


class SessionMessageViewSet(viewsets.ModelViewSet):
    serializer_class = SessionMessageSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = (parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser)

    def get_queryset(self):
        session_id = self.request.query_params.get('session')
        if not session_id:
            return SessionMessage.objects.none()
        
        user = self.request.user
        session = get_object_or_404(LearningSession, id=session_id)
        
        # Security: Only allow the student or admin to see messages
        if user.role == 'student' and session.student != user:
            return SessionMessage.objects.none()
            
        return SessionMessage.objects.filter(session_id=session_id).order_by('created_at')

    def perform_create(self, serializer):
        session_id = self.request.data.get('session')
        session = get_object_or_404(LearningSession, id=session_id)
        
        # Prevent writing if declined
        if session.status == LearningSession.Status.DECLINED:
            raise serializers.ValidationError("Cannot send messages on a declined session.")

        serializer.save(sender=self.request.user, session=session)

@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_my_certificates(request):
    from .models import Certificate, Course, Project, CapstoneSubmission
    from .certificate_generator import generate_certificate_pdf
    from .serializers import CourseProgressSerializer
    from datetime import datetime
    import time

    enrolled_courses = Course.objects.filter(enrollments__student=request.user)
    serializer = CourseProgressSerializer(enrolled_courses, many=True, context={'request': request})

    for course_data in serializer.data:
        # 1. CHECK PROGRESS >= 85%
        if course_data.get('progress_percentage', 0) >= 85:
            course = Course.objects.get(id=course_data['id'])
            
            # 2. CHECK CAPSTONE (If course has a capstone, they MUST pass it)
            project = Project.objects.filter(course=course).first()
            if project:
                capstone_passed = CapstoneSubmission.objects.filter(
                    student=request.user, 
                    project=project, 
                    status='graded',
                    score__gte=70 # Must score 70 or above
                ).exists()
                
                if not capstone_passed:
                    continue # Skip generation if capstone isn't passed
            
            # Check if the certificate already exists AND has a valid file
            existing = Certificate.objects.filter(student=request.user, course=course).first()
            if existing and existing.file:
                continue # Already done, skip

            # If it exists but has no file, delete it so we can regenerate
            if existing:
                existing.delete()

            year = datetime.now().year
            raw_name = request.user.full_name or request.user.username
            first_name = raw_name.split()[0].upper()
            first_name = ''.join(c for c in first_name if c.isalnum())[:10] or "STUDENT"
            
            unique_suffix = str(int(time.time()))[-6:]
            cert_id = f"DOI-{year}-{first_name}-{unique_suffix}"

            try:
                new_cert = Certificate.objects.create(
                    student=request.user,
                    course=course,
                    certificate_id=cert_id
                )
                generate_certificate_pdf(new_cert)
            except Exception as e:
                print(f"CERT GENERATION FAILED: {e}")
                Certificate.objects.filter(certificate_id=cert_id).delete()

    certs = Certificate.objects.filter(student=request.user).order_by('-issued_at')
    data = []
    for cert in certs:
        if not cert.file:
            try:
                generate_certificate_pdf(cert)
            except Exception as e:
                print(f"CERT PDF ERROR: {e}")
                continue
        data.append({
            "id": cert.id,
            "certificate_id": cert.certificate_id,
            "course_title": cert.course.title,
            "issued_at": cert.issued_at,
            "file_url": request.build_absolute_uri(cert.file.url) if cert.file else None
        })
    return Response(data)


from rest_framework.decorators import action
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import User, Course, Module, Lesson, LessonProgress, ModuleAssessment, AssessmentAttempt, AssignmentSubmission, Project, CapstoneSubmission, Certificate

class StudentManagementViewSet(viewsets.ViewSet):
    # ... (keep your existing list and dashboard_stats methods) ...

    @action(detail=True, methods=['get'], url_path='course/(?P<course_id>[^/.]+)/progress')
    def course_progress(self, request, pk=None, course_id=None):
        """Returns the detailed live progress of a student in a specific course."""
        try:
            student = User.objects.get(id=pk, role='student')
            course = Course.objects.get(id=course_id)
        except (User.DoesNotExist, Course.DoesNotExist):
            return Response({"error": "Student or Course not found"}, status=404)

        # 1. Overall Course Progress
        modules = Module.objects.filter(course=course).order_by('order')
        
        course_data = {
            "course_title": course.title,
            "student_name": student.full_name or student.username,
            "modules": [],
            "capstone": None,
            "certificate": None
        }

        # 2. Module & Lesson Breakdown
        for module in modules:
            lessons = Lesson.objects.filter(module=module).order_by('order')
            lesson_data = []
            
            completed_lessons_count = 0
            for lesson in lessons:
                is_completed = LessonProgress.objects.filter(student=student, lesson=lesson, status='completed').exists()
                if is_completed:
                    completed_lessons_count += 1
                lesson_data.append({
                    "id": lesson.id,
                    "title": lesson.title,
                    "is_completed": is_completed
                })
            
            # Module Assessments
            assessments = ModuleAssessment.objects.filter(module=module)
            assessment_data = []
            for assessment in assessments:
                passed = False
                score = None
                if assessment.assessment_type == 'quiz':
                    attempt = AssessmentAttempt.objects.filter(student=student, assessment=assessment).order_by('-score').first()
                    if attempt:
                        passed = attempt.passed
                        score = attempt.score
                else:
                    submission = AssignmentSubmission.objects.filter(student=student, assessment=assessment, status='graded').first()
                    if submission:
                        passed = submission.score >= assessment.passing_score if submission.score is not None else False
                        score = submission.score
                
                assessment_data.append({
                    "id": assessment.id,
                    "title": assessment.title,
                    "type": assessment.assessment_type,
                    "is_passed": passed,
                    "score": score
                })

            course_data["modules"].append({
                "id": module.id,
                "title": module.title,
                "total_lessons": lessons.count(),
                "completed_lessons": completed_lessons_count,
                "lessons": lesson_data,
                "assessments": assessment_data
            })

        # 3. Capstone Progress
        project = Project.objects.filter(course=course).first()
        if project:
            submission = CapstoneSubmission.objects.filter(student=student, project=project).first()
            if submission:
                course_data["capstone"] = {
                    "title": project.title,
                    "status": submission.status,
                    "score": submission.score,
                    "submitted_at": submission.submitted_at
                }
            else:
                course_data["capstone"] = {
                    "title": project.title,
                    "status": "Not Submitted",
                    "score": None,
                    "submitted_at": None
                }

        # 4. Certificate Status
        cert = Certificate.objects.filter(student=student, course=course).first()
        if cert:
            course_data["certificate"] = {
                "id": cert.certificate_id,
                "issued_at": cert.issued_at,
                "file_url": request.build_absolute_uri(cert.file.url) if cert.file else None
            }

        return Response(course_data)


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def resume_course(request, course_id):
    """Returns the next uncompleted lesson ID for the student in a course."""
    enrollment = Enrollment.objects.filter(student=request.user, course_id=course_id).first()
    if not enrollment or not enrollment.is_paid:
        return Response({"error": "Not enrolled or unpaid"}, status=403)

    lessons = list(
        Lesson.objects.filter(module__course_id=course_id)
        .order_by('module__order', 'order', 'id')
        .values_list('id', flat=True)
    )
    if not lessons:
        return Response({"error": "No lessons in course"}, status=404)

    completed_ids = set(
        LessonProgress.objects.filter(student=request.user, status='completed')
        .values_list('lesson_id', flat=True)
    )

    for lid in lessons:
        if lid not in completed_ids:
            return Response({"lesson_id": lid})

    return Response({"lesson_id": lessons[0], "all_complete": True})


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def lesson_context(request, lesson_id):
    """Returns the lesson's course (with modules + lessons) plus prev/next lesson IDs.
    Replaces the heavy /courses/ + /dashboard/ calls in LessonLayout."""
    lesson = get_object_or_404(Lesson, id=lesson_id)
    course = lesson.module.course

    # Serialize the course with the full CourseSerializer
    course_data = CourseSerializer(course, context={'request': request}).data

    # Ordered list of lesson IDs in this course (for prev/next nav)
    ordered = list(
        Lesson.objects.filter(module__course=course)
        .order_by('module__order', 'order', 'id')
        .values_list('id', flat=True)
    )
    try:
        idx = ordered.index(lesson.id)
        prev_id = ordered[idx - 1] if idx > 0 else None
        next_id = ordered[idx + 1] if idx < len(ordered) - 1 else None
    except ValueError:
        prev_id = next_id = None

    return Response({
        "course": course_data,
        "prev_lesson_id": prev_id,
        "next_lesson_id": next_id,
    })
