from rest_framework import serializers
from .models import (
    User, Course, Module, Lesson, Enrollment, LessonProgress, 
    ModuleAssessment, Question, StudentAnswer, Message, ActivityEvent,
    Notification, Certificate, AssessmentAttempt, CapstoneSubmission, Project, 
    LessonResource, AssignmentSubmission, LearningSession, SessionMessage
)

from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
import cloudinary.utils


# ========================================================
# HELPER: Generate signed Cloudinary URL for any file type
# ========================================================
def get_signed_file_url(file_field):
    """
    Returns a signed Cloudinary URL for files.
    Bypasses the 'upload' delivery restriction that blocks raw files
    (xlsx, csv, sql, docx, pdf) on free accounts.
    Images use resource_type='image'; everything else uses 'raw'.
    """
    if not file_field:
        return None

    name = file_field.name
    ext = name.lower().split('.')[-1] if '.' in name else ''
    image_exts = {
        'jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp',
        'tiff', 'ico', 'avif', 'heic'
    }
    resource_type = 'image' if ext in image_exts else 'raw'

    try:
        url, _ = cloudinary.utils.cloudinary_url(
            name,
            resource_type=resource_type,
            type='upload',
            sign_url=True,
            secure=True,
        )
        return url
    except Exception as e:
        print(f"SIGNED URL ERROR: {e}")
        try:
            return file_field.url
        except Exception:
            return None


class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        
        # Add custom claims to the token payload
        token['role'] = user.role
        token['is_staff'] = user.is_staff
        token['username'] = user.username
        token['full_name'] = user.full_name
        
        return token
# ========================================================
# 1. ASSESSMENT SERIALIZERS (Secure Split)
# ========================================================

class StudentQuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = ['id', 'question_type', 'prompt', 'options', 'points']

class StudentAssessmentSerializer(serializers.ModelSerializer):
    questions = StudentQuestionSerializer(many=True, read_only=True)
    class Meta:
        model = ModuleAssessment
        fields = ['id', 'title', 'passing_score', 'time_limit_minutes', 'questions', 'assessment_type', 'instructions', 'attachment']
    
    def validate_attachment(self, value):
        if value:
            import os
            allowed_extensions = [
                '.pdf', '.doc', '.docx', '.txt',
                '.xls', '.xlsx', '.csv',
                '.sql', '.py', '.ipynb', '.pbix',
                '.png', '.jpg', '.jpeg',
                '.ppt', '.pptx'
            ]
            ext = os.path.splitext(value.name)[1].lower()
            if ext not in allowed_extensions:
                raise serializers.ValidationError(
                    f"File type '{ext}' is not allowed for attachments. Please upload: {', '.join(allowed_extensions)}"
                )
        return value


class AdminQuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = ['id', 'assessment', 'question_type', 'prompt', 'options', 'correct_answer', 'points']

class AdminAssessmentSerializer(serializers.ModelSerializer):
    questions = AdminQuestionSerializer(many=True, read_only=True)
    module_id = serializers.IntegerField(write_only=True, required=False)
    
    class Meta:
        model = ModuleAssessment
        fields = ['id', 'module', 'module_id', 'title', 'passing_score', 'time_limit_minutes', 'questions', 'assessment_type', 'instructions', 'attachment']

    def create(self, validated_data):
        module_id = validated_data.pop('module_id', None)
        if module_id:
            try:
                validated_data['module'] = Module.objects.get(id=module_id)
            except Module.DoesNotExist:
                raise serializers.ValidationError({"module_id": "Module not found."})
        
        return super().create(validated_data)

    def validate_attachment(self, value):
        if value:
            import os
            allowed_extensions = [
                '.pdf', '.doc', '.docx', '.txt',
                '.xls', '.xlsx', '.csv',
                '.sql', '.py', '.ipynb', '.pbix',
                '.png', '.jpg', '.jpeg',
                '.ppt', '.pptx'
            ]
            ext = os.path.splitext(value.name)[1].lower()
            if ext not in allowed_extensions:
                raise serializers.ValidationError(
                    f"File type '{ext}' is not allowed for attachments. Please upload: {', '.join(allowed_extensions)}"
                )
        return value
    
# ========================================================
# 2. CORE COURSE & CURRICULUM
# ========================================================
class LessonSerializer(serializers.ModelSerializer):
    is_unlocked = serializers.SerializerMethodField()

    class Meta:
        model = Lesson
        fields = ['id', 'module', 'title', 'content_blocks', 'order', 'is_published', 'is_unlocked']

    def get_is_unlocked(self, obj):
        user = self.context.get('request').user
        if not user.is_authenticated: return False
        
        # OWNERS HAVE FULL ACCESS. INSTRUCTORS DO NOT UNLESS THEY HAVE THE PERMISSION
        is_owner = user.role == 'owner'
        if is_owner: return True
        
        # If they are a delegated admin, they need permission to bypass
        if user.role == 'instructor':
            if 'courses.manage' in (user.permissions or []):
                return True
        
        # ... rest of your logic ...

        # 1. Check if previous modules are COMPLETED (Sequential Lock)
        previous_modules = Module.objects.filter(course=obj.module.course, order__lt=obj.module.order)
        for pm in previous_modules:
            # Check if all lessons in the previous module are completed
            total_lessons = Lesson.objects.filter(module=pm).count()
            completed_lessons = LessonProgress.objects.filter(student=user, lesson__module=pm, status='completed').count()
            
            if total_lessons > 0 and completed_lessons < total_lessons:
                return False
                
            # Check if ALL assessments in the previous module are passed
            prev_assessments = ModuleAssessment.objects.filter(module=pm)
            for pa in prev_assessments:
                passed = False
                if pa.assessment_type == 'quiz':
                    passed = AssessmentAttempt.objects.filter(student=user, assessment=pa, passed=True).exists()
                else:
                    sub = AssignmentSubmission.objects.filter(student=user, assessment=pa, status='graded').first()
                    if sub and sub.score is not None and sub.score >= pa.passing_score:
                        passed = True
                
                if not passed:
                    return False

        # 2. Check if paid OR if it's a free lesson in the first module
        enrollment = Enrollment.objects.filter(student=user, course=obj.module.course).first()
        is_paid = enrollment.is_paid if enrollment else False
        
        if is_paid: return True
        
        # 3. If NOT paid, only the first 3 lessons of Module 1 are unlocked
        if obj.module.order == 1:
            module_lessons = list(Lesson.objects.filter(module=obj.module).order_by('order', 'id').values_list('id', flat=True))
            try:
                if module_lessons.index(obj.id) < 3:
                    return True
            except ValueError:
                pass
                
        return False

class LessonListSerializer(serializers.ModelSerializer):
    is_unlocked = serializers.SerializerMethodField()

    class Meta:
        model = Lesson
        fields = ['id', 'module', 'title', 'order', 'is_published', 'is_unlocked']

    def get_is_unlocked(self, obj):
        user = self.context.get('request').user
        if not user.is_authenticated: return False

        is_owner = user.role == 'owner'
        if is_owner: return True
        if user.role == 'instructor':
            if 'courses.manage' in (user.permissions or []):
                return True

        previous_modules = Module.objects.filter(course=obj.module.course, order__lt=obj.module.order)
        for pm in previous_modules:
            total_lessons = Lesson.objects.filter(module=pm).count()
            completed_lessons = LessonProgress.objects.filter(student=user, lesson__module=pm, status='completed').count()
            if total_lessons > 0 and completed_lessons < total_lessons:
                return False
            prev_assessments = ModuleAssessment.objects.filter(module=pm)
            for pa in prev_assessments:
                passed = False
                if pa.assessment_type == 'quiz':
                    passed = AssessmentAttempt.objects.filter(student=user, assessment=pa, passed=True).exists()
                else:
                    sub = AssignmentSubmission.objects.filter(student=user, assessment=pa, status='graded').first()
                    if sub and sub.score is not None and sub.score >= pa.passing_score:
                        passed = True
                if not passed:
                    return False

        enrollment = Enrollment.objects.filter(student=user, course=obj.module.course).first()
        is_paid = enrollment.is_paid if enrollment else False
        if is_paid: return True

        if obj.module.order == 1:
            module_lessons = list(Lesson.objects.filter(module=obj.module).order_by('order', 'id').values_list('id', flat=True))
            try:
                if module_lessons.index(obj.id) < 3:
                    return True
            except ValueError:
                pass

        return False


class CourseListSerializer(serializers.ModelSerializer):
    module_count = serializers.SerializerMethodField()
    lesson_count = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = [
            'id', 'title', 'slug', 'description', 'image', 'price',
            'is_published', 'coming_soon', 'order',
            'module_count', 'lesson_count'
        ]

    def get_module_count(self, obj):
        return obj.modules.count()

    def get_lesson_count(self, obj):
        return Lesson.objects.filter(module__course=obj).count()


class ModuleSerializer(serializers.ModelSerializer):
    lessons = LessonListSerializer(many=True, read_only=True)
    assessments = serializers.SerializerMethodField() 

    class Meta:
        model = Module
        fields = ['id', 'course', 'title', 'description', 'order', 'is_published', 'lessons', 'assessments']

    def get_assessments(self, obj):
        user = self.context.get('request').user
        assessments = ModuleAssessment.objects.filter(module=obj)
        
        if not assessments.exists(): return []

        # 1. CHECK ADMIN BYPASS
        is_owner = user.role == 'owner'
        is_content_admin = user.role == 'instructor' and 'courses.manage' in (user.permissions or [])
        
        # If they are an admin with course permissions, everything is unlocked
        if is_owner or is_content_admin:
            result = []
            for assessment in assessments:
                result.append({
                    "id": assessment.id,
                    "title": assessment.title,
                    "passing_score": assessment.passing_score,
                    "assessment_type": assessment.assessment_type,
                    "instructions": assessment.instructions,
                    "attachment": get_signed_file_url(assessment.attachment),
                    "questions": StudentQuestionSerializer(assessment.questions, many=True).data,
                    "is_unlocked": True
                })
            return result

        # 2. CHECK PAYMENT STATUS (For students and support admins)
        enrollment = Enrollment.objects.filter(student=user, course=obj.course).first()
        is_paid = enrollment.is_paid if enrollment else False

        # If not paid, NOTHING is unlocked in this module
        if not is_paid:
            result = []
            for assessment in assessments:
                result.append({
                    "id": assessment.id,
                    "title": assessment.title,
                    "passing_score": assessment.passing_score,
                    "assessment_type": assessment.assessment_type,
                    "instructions": assessment.instructions,
                    "attachment": get_signed_file_url(assessment.attachment),
                    "questions": StudentQuestionSerializer(assessment.questions, many=True).data,
                    "is_unlocked": False
                })
            return result

        # 3. Check if previous modules are COMPLETED
        previous_modules = Module.objects.filter(course=obj.course, order__lt=obj.order)
        previous_complete = True
        for pm in previous_modules:
            total_l = Lesson.objects.filter(module=pm).count()
            comp_l = LessonProgress.objects.filter(student=user, lesson__module=pm, status='completed').count()
            if total_l > 0 and comp_l < total_l:
                previous_complete = False
                break
                
            prev_assessments = ModuleAssessment.objects.filter(module=pm)
            for pa in prev_assessments:
                passed = False
                if pa.assessment_type == 'quiz':
                    passed = AssessmentAttempt.objects.filter(student=user, assessment=pa, passed=True).exists()
                else:
                    sub = AssignmentSubmission.objects.filter(student=user, assessment=pa, status='graded').first()
                    if sub and sub.score is not None and sub.score >= pa.passing_score:
                        passed = True

                if not passed:
                    previous_complete = False
                    break

        # 4. Check if ALL lessons in THIS module are completed
        total_lessons = Lesson.objects.filter(module=obj).count()
        completed_lessons = LessonProgress.objects.filter(student=user, lesson__module=obj, status='completed').count()
        lessons_done = (total_lessons > 0 and completed_lessons == total_lessons)

        is_unlocked = previous_complete and lessons_done

        result = []
        for assessment in assessments:
            result.append({
                "id": assessment.id,
                "title": assessment.title,
                "passing_score": assessment.passing_score,
                "assessment_type": assessment.assessment_type,
                "instructions": assessment.instructions,
                "attachment": get_signed_file_url(assessment.attachment),
                "questions": StudentQuestionSerializer(assessment.questions, many=True).data,
                "is_unlocked": is_unlocked
            })
            
        return result
    
class CourseSerializer(serializers.ModelSerializer):
    modules = ModuleSerializer(many=True, read_only=True)
    module_count = serializers.SerializerMethodField()
    lesson_count = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = [
            'id', 'title', 'slug', 'description', 'image', 'price',
            'is_published', 'coming_soon', 'order',
            'modules', 'module_count', 'lesson_count'
        ]

    def get_module_count(self, obj):
        return obj.modules.count()

    def get_lesson_count(self, obj):
        return Lesson.objects.filter(module__course=obj).count()

# ========================================================
# 3. USERS & ENROLLMENTS
# ========================================================
class UserAdminSerializer(serializers.ModelSerializer):
    enrolled_count = serializers.IntegerField(read_only=True)
    completed_lessons = serializers.IntegerField(read_only=True)

    class Meta:
        model = User
        fields = [
            'id', 'username', 'full_name', 'email',
            'date_joined', 'is_active', 'role',
            'enrolled_count', 'completed_lessons'
        ]

class EnrollmentSerializer(serializers.ModelSerializer):
    course_title = serializers.ReadOnlyField(source='course.title')
    course_id = serializers.PrimaryKeyRelatedField(queryset=Course.objects.all(), source='course') # <-- REMOVED write_only=True

    class Meta:
        model = Enrollment
        fields = ['id', 'course_id', 'course_title', 'enrolled_at', 'is_approved', 'is_paid', 'payment_status']
        read_only_fields = ['payment_reference', 'payment_status']

    class Meta:
        model = Enrollment
        fields = ['id', 'course_id', 'course_title', 'enrolled_at', 'is_approved', 'is_paid', 'payment_status']
        read_only_fields = ['payment_reference', 'payment_status']

# ========================================================
# 4. ACTIVITY & MESSAGING
# ========================================================
class ActivityEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivityEvent
        fields = ['id', 'event_type', 'created_at', 'target_type', 'target_id']

class MessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.ReadOnlyField(source='sender.username')
    receiver_name = serializers.ReadOnlyField(source='receiver.username')
    
    class Meta:
        model = Message
        fields = ['id', 'sender', 'sender_name', 'receiver', 'receiver_name', 'content', 'is_read', 'created_at']
        read_only_fields = ['sender', 'receiver']

# ========================================================
# 5. DASHBOARD & CERTIFICATES
# ========================================================
class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = ['id', 'notification_type', 'title', 'message', 'target_url', 'is_read', 'created_at']

class CertificateSerializer(serializers.ModelSerializer):
    course_name = serializers.ReadOnlyField(source='course.title')
    class Meta:
        model = Certificate
        fields = '__all__'

class StudentDashboardSerializer(serializers.ModelSerializer):
    enrolled_courses = serializers.SerializerMethodField()
    recent_activity = serializers.SerializerMethodField()
    completed_lessons_count = serializers.SerializerMethodField()
    overall_progress = serializers.SerializerMethodField()
    capstone_count = serializers.SerializerMethodField()
    assessment_count = serializers.SerializerMethodField()
    certificate_count = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'username', 'full_name', 'email', 'is_verified',
            'enrolled_courses', 'recent_activity',
            'completed_lessons_count', 'overall_progress',
            'capstone_count', 'assessment_count',
            'certificate_count'
        ]

    def get_enrolled_courses(self, obj):
        from django.db.models import Count, Q

        enrollments = (
            Enrollment.objects.filter(student=obj)
            .select_related('course')
            .annotate(
                total_lessons=Count(
                    'course__modules__lessons',
                    distinct=True
                ),
                completed_lessons=Count(
                    'course__modules__lessons__progress',
                    filter=Q(
                        course__modules__lessons__progress__student=obj,
                        course__modules__lessons__progress__status='completed'
                    ),
                    distinct=True
                ),
            )
        )

        course_data = []
        for e in enrollments:
            course = e.course
            total = e.total_lessons or 0
            done = e.completed_lessons or 0
            pct = round((done / total) * 100) if total > 0 else 0
            course_data.append({
                "id": course.id,
                "title": course.title,
                "slug": course.slug,
                "progress": pct,
            })
        return course_data

    def get_recent_activity(self, obj):
        events = ActivityEvent.objects.filter(user=obj).order_by('-created_at')[:5]
        return [{"action": e.event_type, "date": e.created_at} for e in events]

    def get_completed_lessons_count(self, obj):
        return LessonProgress.objects.filter(student=obj, status='completed').count()

    def get_overall_progress(self, obj):
        enrolled_courses = list(
            Enrollment.objects.filter(student=obj).values_list('course_id', flat=True)
        )
        if not enrolled_courses:
            return 0

        total_lessons = Lesson.objects.filter(module__course_id__in=enrolled_courses).count()
        total_assessments = ModuleAssessment.objects.filter(module__course_id__in=enrolled_courses).count()

        completed_lessons = LessonProgress.objects.filter(
            student=obj,
            status='completed',
            lesson__module__course_id__in=enrolled_courses,
        ).count()

        passed_quizzes = AssessmentAttempt.objects.filter(
            student=obj,
            passed=True,
            assessment__module__course_id__in=enrolled_courses,
        ).values('assessment_id').distinct().count()

        passed_practicals = 0
        practicals = (
            AssignmentSubmission.objects
            .filter(
                student=obj,
                status='graded',
                assessment__module__course_id__in=enrolled_courses,
            )
            .select_related('assessment')
        )
        for sub in practicals:
            if sub.score is not None and sub.score >= sub.assessment.passing_score:
                passed_practicals += 1

        total_items = total_lessons + total_assessments
        completed_items = completed_lessons + passed_quizzes + passed_practicals
        if total_items == 0:
            return 0
        return round((completed_items / total_items) * 100)

    def get_certificate_count(self, obj):
        return Certificate.objects.filter(student=obj).count()

    def get_capstone_count(self, obj):
        return CapstoneSubmission.objects.filter(student=obj).count()

    def get_assessment_count(self, obj):
        practicals = AssignmentSubmission.objects.filter(student=obj).values('assessment_id').distinct().count()
        quizzes = AssessmentAttempt.objects.filter(student=obj).values('assessment_id').distinct().count()
        return practicals + quizzes


class CourseProgressSerializer(serializers.ModelSerializer):
    total_lessons = serializers.SerializerMethodField()
    completed_lessons = serializers.SerializerMethodField()
    total_assessments = serializers.SerializerMethodField()
    passed_assessments = serializers.SerializerMethodField()
    is_capstone_unlocked = serializers.SerializerMethodField()
    progress_percentage = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = ['id', 'title', 'slug', 'total_lessons', 'completed_lessons', 'total_assessments', 'passed_assessments', 'is_capstone_unlocked', 'progress_percentage']

    def get_total_lessons(self, obj):
        return Lesson.objects.filter(module__course=obj).count()

    def get_completed_lessons(self, obj):
        return LessonProgress.objects.filter(student=self.context['request'].user, lesson__module__course=obj, status='completed').count()

    def get_total_assessments(self, obj):
        return ModuleAssessment.objects.filter(module__course=obj).count()

    def get_passed_assessments(self, obj):
        user = self.context['request'].user
        
        passed_quizzes = AssessmentAttempt.objects.filter(
            student=user, assessment__module__course=obj, passed=True
        ).values('assessment').distinct().count()

        passed_practicals = 0
        practicals = AssignmentSubmission.objects.filter(
            student=user, 
            assessment__module__course=obj, 
            status='graded'
        ).select_related('assessment')

        for sub in practicals:
            if sub.score is not None and sub.score >= sub.assessment.passing_score:
                passed_practicals += 1

        return passed_quizzes + passed_practicals

    def get_is_capstone_unlocked(self, obj):
        user = self.context['request'].user
        
        # 1. Check if all lessons are complete
        total_l = self.get_total_lessons(obj)
        comp_l = self.get_completed_lessons(obj)
        lessons_done = (total_l > 0 and comp_l == total_l)

        # 2. Check if all assessments (quizzes + practicals) are passed
        total_a = self.get_total_assessments(obj)
        pass_a = self.get_passed_assessments(obj)
        assessments_done = (total_a > 0 and pass_a == total_a)

        # If there are no assessments, passing an empty list should not lock the capstone
        if total_a == 0:
            assessments_done = True

        return lessons_done and assessments_done

    def get_progress_percentage(self, obj):
        total = self.get_total_lessons(obj) + self.get_total_assessments(obj)
        done = self.get_completed_lessons(obj) + self.get_passed_assessments(obj)
        if total == 0: return 0
        return round((done / total) * 100)

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = ['id', 'course', 'title', 'description', 'starter_file', 'due_date', 'created_at']

from .models import SubmissionFile

class SubmissionFileSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = SubmissionFile
        fields = ['id', 'file', 'file_url', 'uploaded_at']

    def get_file_url(self, obj):
        return get_signed_file_url(obj.file)

class CapstoneSubmissionSerializer(serializers.ModelSerializer):
    student_name = serializers.ReadOnlyField(source='student.username')
    project_title = serializers.ReadOnlyField(source='project.title')
    course_title = serializers.ReadOnlyField(source='project.course.title')
    files = SubmissionFileSerializer(many=True, read_only=True) # Include files

    class Meta:
        model = CapstoneSubmission
        fields = [
            'id', 'student', 'student_name', 'project', 'project_title', 'course_title', 
            'status', 'score', 'feedback', 'files', 'submitted_at'
        ]
        read_only_fields = ['student', 'status', 'score', 'feedback']

class PublicCourseSerializer(serializers.ModelSerializer):
    module_count = serializers.SerializerMethodField()
    lesson_count = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = ['id', 'title', 'slug', 'description', 'image', 'price', 'coming_soon', 'module_count', 'lesson_count']

    def get_module_count(self, obj):
        return obj.modules.count()

    def get_lesson_count(self, obj):
        return Lesson.objects.filter(module__course=obj).count()


class LessonListSerializer(serializers.ModelSerializer):
    is_unlocked = serializers.SerializerMethodField()

    class Meta:
        model = Lesson
        fields = ['id', 'module', 'title', 'order', 'is_published', 'is_unlocked']

    def get_is_unlocked(self, obj):
        user = self.context.get('request').user
        if not user.is_authenticated: return False

        is_owner = user.role == 'owner'
        if is_owner: return True
        if user.role == 'instructor':
            if 'courses.manage' in (user.permissions or []):
                return True

        previous_modules = Module.objects.filter(course=obj.module.course, order__lt=obj.module.order)
        for pm in previous_modules:
            total_lessons = Lesson.objects.filter(module=pm).count()
            completed_lessons = LessonProgress.objects.filter(student=user, lesson__module=pm, status='completed').count()
            if total_lessons > 0 and completed_lessons < total_lessons:
                return False
            prev_assessments = ModuleAssessment.objects.filter(module=pm)
            for pa in prev_assessments:
                passed = False
                if pa.assessment_type == 'quiz':
                    passed = AssessmentAttempt.objects.filter(student=user, assessment=pa, passed=True).exists()
                else:
                    sub = AssignmentSubmission.objects.filter(student=user, assessment=pa, status='graded').first()
                    if sub and sub.score is not None and sub.score >= pa.passing_score:
                        passed = True
                if not passed:
                    return False

        enrollment = Enrollment.objects.filter(student=user, course=obj.module.course).first()
        is_paid = enrollment.is_paid if enrollment else False
        if is_paid: return True

        if obj.module.order == 1:
            module_lessons = list(
                Lesson.objects.filter(module=obj.module)
                .order_by('order', 'id')
                .values_list('id', flat=True)
            )
            try:
                if module_lessons.index(obj.id) < 3:
                    return True
            except ValueError:
                pass

        return False


class CourseListSerializer(serializers.ModelSerializer):
    module_count = serializers.SerializerMethodField()
    lesson_count = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = [
            'id', 'title', 'slug', 'description', 'image', 'price',
            'is_published', 'coming_soon', 'order',
            'module_count', 'lesson_count'
        ]

    def get_module_count(self, obj):
        return obj.modules.count()

    def get_lesson_count(self, obj):
        return Lesson.objects.filter(module__course=obj).count()


# ========================================================
# 6. LESSON RESOURCES
# ========================================================
class LessonResourceSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = LessonResource
        fields = [
            'id', 'lesson', 'title', 'description', 'category', 
            'file', 'file_url', 'url', 'display_order', 'uploaded_at'
        ]
        read_only_fields = ['lesson']

    def get_file_url(self, obj):
        return get_signed_file_url(obj.file)

# ========================================================
# 7. PRACTICAL ASSESSMENT SUBMISSIONS
# ========================================================
class AssignmentSubmissionSerializer(serializers.ModelSerializer):
    student_name = serializers.ReadOnlyField(source='student.username')
    assessment_title = serializers.ReadOnlyField(source='assessment.title')
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = AssignmentSubmission
        fields = [
            'id', 'student', 'student_name', 'assessment', 'assessment_title', 
            'file', 'file_url', 'status', 'score', 'feedback', 'submitted_at', 'graded_at'
        ]
        read_only_fields = ['student', 'status', 'score', 'feedback', 'graded_at']

    def get_file_url(self, obj):
        return get_signed_file_url(obj.file)

    def validate_file(self, value):
        allowed_extensions = [
            '.pdf', '.doc', '.docx', '.txt',
            '.xls', '.xlsx', '.csv',
            '.sql', '.py', '.ipynb', '.pbix',
            '.png', '.jpg', '.jpeg',
            '.ppt', '.pptx'
        ]
        import os
        ext = os.path.splitext(value.name)[1].lower()
        
        if ext not in allowed_extensions:
            raise serializers.ValidationError(
                f"File type '{ext}' is not allowed. Please upload: {', '.join(allowed_extensions)}"
            )
        return value

class SessionMessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.ReadOnlyField(source='sender.username')
    sender_role = serializers.ReadOnlyField(source='sender.role')
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = SessionMessage
        fields = ['id', 'session', 'sender', 'sender_name', 'sender_role', 'content', 'file', 'file_url', 'created_at']
        read_only_fields = ['sender']

    def get_file_url(self, obj):
        return get_signed_file_url(obj.file)


class LearningSessionSerializer(serializers.ModelSerializer):
    student_name = serializers.ReadOnlyField(source='student.username')
    course_title = serializers.ReadOnlyField(source='course.title')
    module_title = serializers.ReadOnlyField(source='module.title')
    lesson_titles = serializers.SerializerMethodField()
    attachment_url = serializers.SerializerMethodField()
    messages = SessionMessageSerializer(many=True, read_only=True)

    class Meta:
        model = LearningSession
        fields = [
            'id', 'student', 'student_name', 'course', 'course_title', 
            'module', 'module_title', 'lessons', 'lesson_titles', 
            'title', 'reason', 'session_type', 'preferred_datetime', 
            'alternative_datetime', 'status', 'proposed_datetime', 
            'admin_notes', 'meeting_link', 'attachment', 'attachment_url', 
            'messages', 'created_at', 'updated_at'
        ]
        read_only_fields = ['student', 'status', 'proposed_datetime', 'admin_notes', 'meeting_link']

    def get_lesson_titles(self, obj):
        return [{"id": l.id, "title": l.title} for l in obj.lessons.all()]

    def get_attachment_url(self, obj):
        return get_signed_file_url(obj.attachment)
