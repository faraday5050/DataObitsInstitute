from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'courses', views.CourseViewSet, basename='course')
router.register(r'modules', views.ModuleViewSet, basename='module')
router.register(r'lessons', views.LessonViewSet, basename='lesson')
router.register(r'enrollments', views.EnrollmentViewSet, basename='enrollment')
router.register(r'messages', views.MessageViewSet, basename='message')
router.register(r'assessments', views.AssessmentViewSet, basename='assessment')
router.register(r'admin/students', views.StudentManagementViewSet, basename='admin-students')
router.register(r'questions', views.QuestionViewSet, basename='question')
router.register(r'capstones', views.CapstoneSubmissionViewSet, basename='capstone')
router.register(r'projects', views.ProjectViewSet, basename='project')
router.register(r'resources', views.ResourceViewSet, basename='resource')
router.register(r'sessions', views.LearningSessionViewSet, basename='session')
router.register(r'session-messages', views.SessionMessageViewSet, basename='session-message')
router.register(r'lesson-resources', views.LessonResourceViewSet, basename='lesson-resource')
router.register(r'assignment-submissions', views.AssignmentSubmissionViewSet, basename='assignment-submissions')




urlpatterns = [
    path("health/", views.health),
    path("dashboard/", views.student_dashboard_data),
    path("notifications/", views.get_notifications),
    path("sql-lab/", views.run_sql_query, name="run_sql_query"),
    path("sql-lab/reset/", views.reset_sql_sandbox, name="reset_sql_sandbox"),
    path("complete-lesson/<int:lesson_id>/", views.complete_lesson),
    path("faraday-secure-domain/analytics/", views.admin_analytics),
    path("faraday-secure-domain/messages/", views.admin_messages),
    path("payment-history/", views.payment_history, name="payment-history"),
    path("sessions/<int:session_id>/respond/", views.respond_to_reschedule, name="respond-reschedule"),
    path("", include(router.urls)),
    path("submit-assessment/<int:assessment_id>/", views.submit_assessment, name="submit-assessment"),
    path("lessons/<int:lesson_id>/progress/", views.get_lesson_with_progress, name="lesson-progress"),
    path("lessons/<int:lesson_id>/context/", views.lesson_context, name="lesson-context"),
    path("completed-lessons/", views.get_completed_lessons, name="completed-lessons"),
    path("passed-assessments/", views.get_passed_assessments, name="passed-assessments"),
    path("resume/<int:course_id>/", views.resume_course, name="resume-course"),
    path("assessments/module/<int:module_id>/", views.get_or_create_assessment, name="get-assessment"),
    path("assessments/module/<int:module_id>/create/", views.create_assessment_for_module, name="create-assessment"),
    path("user-attempts/<int:assessment_id>/", views.get_user_attempts, name="user-attempts"),
    path("payments/initialize/", views.initialize_payment, name="initialize-payment"),
    path("payments/verify/", views.verify_payment, name="verify-payment"),
    path("payments/webhook/", views.paystack_webhook, name="paystack-webhook"), # Changed this line
    path("student-progress/", views.get_student_progress, name="student-progress"),
    path("public-courses/", views.public_courses, name="public-courses"),
    path("certificates/", views.get_my_certificates, name="my-certificates"),\
    # Custom path for the detailed course progress
    path("admin/students/<int:pk>/course/<int:course_id>/progress/", views.StudentManagementViewSet.as_view({'get': 'course_progress'}), name='admin-student-course-progress'),

]
