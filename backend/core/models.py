from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone

# ---------------------------------------------------------
# 1. USERS & ROLES
# ---------------------------------------------------------
class User(AbstractUser):
    class Roles(models.TextChoices):
        STUDENT = "student", "Student"
        INSTRUCTOR = "instructor", "Instructor"
        TA = "ta", "Teaching Assistant"
        OWNER = "owner", "Owner"

    role = models.CharField(max_length=20, choices=Roles.choices, default=Roles.STUDENT)
    admin_title = models.CharField(max_length=100, blank=True, help_text="e.g. Head of Curriculum")
    permissions = models.JSONField(default=list, blank=True, help_text="List of granted permission strings")
    avatar = models.ImageField(upload_to="avatars/", null=True, blank=True)
    avatar = models.ImageField(upload_to="avatars/", null=True, blank=True)
    avatar_preset = models.CharField(max_length=50, blank=True, help_text="Preset avatar key")
    bio = models.TextField(blank=True)
    full_name = models.CharField(max_length=200, blank=True)
    phone = models.CharField(max_length=30, blank=True)
    location = models.CharField(max_length=120, blank=True)
    theme = models.CharField(max_length=10, default="light")  # Reserved for dark mode
    email = models.EmailField(unique=True)
    is_verified = models.BooleanField(default=False)
    verification_token = models.CharField(max_length=100, blank=True)
    reset_token = models.CharField(max_length=100, blank=True)
    reset_token_expires = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "users"

    def __str__(self):
        return self.username


# ---------------------------------------------------------
# 2. COURSES, MODULES, LESSONS
# ---------------------------------------------------------
class Course(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="course_covers/", null=True, blank=True) # <--- ADD THIS
    is_published = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    # NEW: Pricing Field
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00, help_text="Price in NGN")

     # NEW CAPSTONE FIELDS
    capstone_title = models.CharField(max_length=200, blank=True, default="Final Capstone Project")
    capstone_description = models.TextField(blank=True, help_text="Instructions for the student")
    capstone_starter_file = models.FileField(upload_to="capstone_starters/", null=True, blank=True, help_text="Optional dataset or starter file")
    
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order"]
        db_table = "courses"

    def __str__(self):
        return self.title


class Module(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="modules")
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=False)

    class Meta:
        ordering = ["order"]
        db_table = "modules"

    def __str__(self):
        return f"{self.course.title} - {self.title}"


class Lesson(models.Model):
    module = models.ForeignKey(Module, on_delete=models.CASCADE, related_name="lessons")
    title = models.CharField(max_length=200)
    resources = models.JSONField(default=list, blank=True) # <-- This is the field we added

    
    # Flexible block system (Text, Video, SQL Lab)
    content_blocks = models.JSONField(default=list, blank=True, help_text="List of content blocks")
    
    order = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order"]
        db_table = "lessons"

    def __str__(self):
        return self.title


class LessonResource(models.Model):
    class Categories(models.TextChoices):
        DATASET = "dataset", "Dataset"
        STARTER_FILE = "starter", "Starter File"
        CHEAT_SHEET = "cheat_sheet", "Cheat Sheet"
        CODE_EXAMPLE = "code", "Code Example"
        GUIDE = "guide", "Reference Guide"
        IMAGE = "image", "Visual Reference"
        OTHER = "other", "Other"

    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name="attached_files")
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, help_text="Explain what this file is for")
    category = models.CharField(max_length=20, choices=Categories.choices, default=Categories.OTHER)
    
    file = models.FileField(upload_to="lesson_resources/", null=True, blank=True)
    url = models.URLField(blank=True, null=True, help_text="For external links")
    
    display_order = models.PositiveIntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["display_order"]
        db_table = "lesson_resources"

    def __str__(self):
        return f"{self.lesson.title} - {self.title}"

# ---------------------------------------------------------
# 3. STUDENT PROGRESS & ACTIVITY
# ---------------------------------------------------------
class Enrollment(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="enrollments")
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="enrollments")
    enrolled_at = models.DateTimeField(auto_now_add=True)
    is_approved = models.BooleanField(default=False)
    
    # NEW: Payment Fields
    is_paid = models.BooleanField(default=False)
    payment_reference = models.CharField(max_length=100, blank=True, null=True)
    payment_status = models.CharField(max_length=50, default="pending")

    class Meta:
        unique_together = ("student", "course")
        db_table = "enrollments"

    def __str__(self):
        return f"{self.student.username} -> {self.course.title}"


class LessonProgress(models.Model):
    class Status(models.TextChoices):
        NOT_STARTED = "not_started", "Not Started"
        IN_PROGRESS = "in_progress", "In Progress"
        COMPLETED = "completed", "Completed"

    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="progress")
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name="progress")
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.NOT_STARTED)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        unique_together = ("student", "lesson")
        db_table = "lesson_progress"


class ActivityEvent(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="activity_events")
    event_type = models.CharField(max_length=50) # e.g., "lesson_completed", "login"
    target_type = models.CharField(max_length=50, blank=True)
    target_id = models.PositiveIntegerField(null=True, blank=True)
    metadata = models.JSONField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        db_table = "activity_events"


# ---------------------------------------------------------
# 4. ASSESSMENTS & GRADING (Module Level)
# ---------------------------------------------------------
class ModuleAssessment(models.Model):
    # Changed from OneToOneField to ForeignKey to allow multiple assessments per module
    module = models.ForeignKey(Module, on_delete=models.CASCADE, related_name="assessments")
    title = models.CharField(max_length=200, default="Module Assessment")
    passing_score = models.PositiveIntegerField(default=70)
    time_limit_minutes = models.PositiveIntegerField(default=30)
    attachment = models.FileField(upload_to="assessment_files/", null=True, blank=True, help_text="Starter file or dataset for students")

    
    # NEW FIELD: Distinguish between auto-graded quizzes and manual assignments
    assessment_type = models.CharField(
        max_length=20, 
        choices=[('quiz', 'Auto-Graded Quiz'), ('practical', 'Practical File Upload')],
        default='quiz'
    )
    instructions = models.TextField(blank=True, help_text="Instructions for practical assignments")

class Question(models.Model):
    class Types(models.TextChoices):
        MCQ = "mcq", "Multiple Choice"
        TRUE_FALSE = "tf", "True/False"
        MULTIPLE_SELECT = "multi", "Multiple Select"

    assessment = models.ForeignKey(ModuleAssessment, on_delete=models.CASCADE, related_name="questions")
    question_type = models.CharField(max_length=20, choices=Types.choices, default=Types.MCQ)
    prompt = models.TextField()
    options = models.JSONField(null=True, blank=True, help_text="List of options")
    correct_answer = models.TextField(blank=True)
    points = models.PositiveIntegerField(default=1)

    class Meta:
        db_table = "questions"


class AssessmentAttempt(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="assessment_attempts")
    assessment = models.ForeignKey(ModuleAssessment, on_delete=models.CASCADE, related_name="attempts")
    score = models.PositiveIntegerField(default=0)
    passed = models.BooleanField(default=False)
    submitted_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "assessment_attempts"


class StudentAnswer(models.Model):
    attempt = models.ForeignKey(AssessmentAttempt, on_delete=models.CASCADE, related_name="answers")
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    response = models.TextField()
    is_correct = models.BooleanField(default=False)

    class Meta:
        db_table = "student_answers"


# ---------------------------------------------------------
# 5. MESSAGING & NOTIFICATIONS
# ---------------------------------------------------------
class Message(models.Model):
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name="sent_messages")
    receiver = models.ForeignKey(User, on_delete=models.CASCADE, related_name="received_messages")
    content = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]
        db_table = "messages"


class Notification(models.Model):
    class Types(models.TextChoices):
        WELCOME = "welcome", "Welcome"
        EMAIL_VERIFIED = "email_verified", "Email Verified"
        PASSWORD_CHANGED = "password_changed", "Password Changed"
        LESSON_COMPLETED = "lesson_completed", "Lesson Completed"
        ASSESSMENT_PASSED = "assessment_passed", "Assessment Passed"
        ASSESSMENT_FAILED = "assessment_failed", "Assessment Failed"
        COURSE_COMPLETED = "course_completed", "Course Completed"
        CAPSTONE_UNLOCKED = "capstone_unlocked", "Capstone Unlocked"
        CAPSTONE_SUBMITTED = "capstone_submitted", "Capstone Submitted"
        CAPSTONE_GRADED = "capstone_graded", "Capstone Graded"
        PAYMENT_SUCCESS = "payment_success", "Payment Successful"
        PAYMENT_FAILED = "payment_failed", "Payment Failed"

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="notifications")
    notification_type = models.CharField(max_length=30, choices=Types.choices, default=Types.WELCOME)
    title = models.CharField(max_length=200)
    message = models.TextField()
    target_url = models.CharField(max_length=300, blank=True, help_text="Link to relevant page")
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        db_table = "notifications"

    def __str__(self):
        return f"{self.user.username} — {self.title}"


class Certificate(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    issued_at = models.DateTimeField(auto_now_add=True)
    certificate_id = models.CharField(max_length=50, unique=True)
    file = models.FileField(upload_to="certificates/", null=True, blank=True)  # <-- ADD THIS

    class Meta:
        db_table = "certificates"

class Project(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="projects")
    title = models.CharField(max_length=200)
    description = models.TextField(help_text="Instructions for the student")
    starter_file = models.FileField(upload_to="project_starters/", null=True, blank=True)
    due_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "projects"

    def __str__(self):
        return f"{self.course.title} - {self.title}"

class CapstoneSubmission(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending Review"
        GRADED = "graded", "Graded"

    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="capstone_submissions")
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="submissions")
    
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    score = models.PositiveIntegerField(null=True, blank=True, help_text="Score out of 100")
    feedback = models.TextField(blank=True, null=True)
    
    submitted_at = models.DateTimeField(auto_now_add=True)
    graded_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "capstone_submissions"
        # Ensure a student only has ONE active submission per project
        unique_together = ("student", "project")

class SubmissionFile(models.Model):
    submission = models.ForeignKey(CapstoneSubmission, on_delete=models.CASCADE, related_name="files")
    file = models.FileField(upload_to="capstone_submissions/")
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "submission_files"

class Resource(models.Model):
    class Categories(models.TextChoices):
        CHEAT_SHEET = "cheat_sheet", "Cheat Sheet"
        DATASET = "dataset", "Dataset"
        TEMPLATE = "template", "Template"
        INTERVIEW = "interview", "Interview Prep"
        GUIDE = "guide", "Guide / Ebook"
        OTHER = "other", "Other"

    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    category = models.CharField(max_length=20, choices=Categories.choices, default=Categories.OTHER)
    file = models.FileField(upload_to="resources/", help_text="Upload PDF, CSV, Excel, etc.")
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-uploaded_at"]
        db_table = "resources"

    def __str__(self):
        return self.title

class AssignmentSubmission(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending Review"
        GRADED = "graded", "Graded"
        NEEDS_REVISION = "revision", "Needs Revision"

    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="assignment_submissions")
    assessment = models.ForeignKey(ModuleAssessment, on_delete=models.CASCADE, related_name="submissions")
    
    file = models.FileField(upload_to="student_submissions/", null=True, blank=True)
    
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    score = models.PositiveIntegerField(null=True, blank=True, help_text="Score out of 100")
    feedback = models.TextField(blank=True, help_text="Instructor feedback")
    
    submitted_at = models.DateTimeField(auto_now_add=True)
    graded_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "assignment_submissions"
        # NO unique_together here. A student can submit for multiple assessments.

# ---------------------------------------------------------
# 6. LEARNING SESSIONS (1-on-1 Mentorship)
# ---------------------------------------------------------
class LearningSession(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending Review"
        RESCHEDULED = "rescheduled", "Reschedule Proposed"
        APPROVED = "approved", "Approved"
        DECLINED = "declined", "Declined"
        COMPLETED = "completed", "Completed"

    class SessionTypes(models.TextChoices):
        CODE_REVIEW = "code_review", "Code Review"
        CONCEPT_CLARIFICATION = "concept", "Concept Clarification"
        CAREER_ADVICE = "career", "Career Advice"
        TROUBLESHOOTING = "troubleshoot", "Troubleshooting"
        OTHER = "other", "Other"

    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="learning_sessions")
    course = models.ForeignKey(Course, on_delete=models.SET_NULL, null=True, blank=True)
    module = models.ForeignKey(Module, on_delete=models.SET_NULL, null=True, blank=True)
    lessons = models.ManyToManyField(Lesson, blank=True, related_name="sessions")
    
    title = models.CharField(max_length=200)
    reason = models.TextField()
    session_type = models.CharField(max_length=20, choices=SessionTypes.choices, default=SessionTypes.OTHER)
    
    preferred_datetime = models.DateTimeField()
    alternative_datetime = models.DateTimeField(null=True, blank=True)
    
    # Scheduling logic
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    proposed_datetime = models.DateTimeField(null=True, blank=True, help_text="Admin's proposed alternative")
    admin_notes = models.TextField(blank=True)
    meeting_link = models.URLField(blank=True, help_text="Google Meet Link")
    
    attachment = models.FileField(upload_to="session_attachments/", null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        db_table = "learning_sessions"

    def __str__(self):
        return f"{self.student.username} - {self.title} ({self.status})"


class SessionMessage(models.Model):
    session = models.ForeignKey(LearningSession, on_delete=models.CASCADE, related_name="messages")
    sender = models.ForeignKey(User, on_delete=models.CASCADE)
    content = models.TextField()
    file = models.FileField(upload_to="session_messages/", null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]
        db_table = "session_messages"

    def __str__(self):
        return f"{self.sender.username} - {self.session.title}"