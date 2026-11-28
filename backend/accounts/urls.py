from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    AdminManagementViewSet, RegisterView, get_current_user, update_profile, change_password,
    request_password_reset, confirm_password_reset,
    verify_email, resend_verification,
    StudentManagementViewSet, get_notifications, mark_notification_read, mark_all_read
)

router = DefaultRouter()
router.register(r'admin/students', StudentManagementViewSet, basename='admin-students')
router.register(r'admin/manage', AdminManagementViewSet, basename='admin-manage') # <-- ADD THIS


urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('me/', get_current_user, name='current-user'),
    path('profile/update/', update_profile, name='profile-update'),
    path('password/change/', change_password, name='password-change'),
    path('password/reset-request/', request_password_reset, name='password-reset-request'),
    path('password/reset-confirm/', confirm_password_reset, name='password-reset-confirm'),
    path('verify-email/<str:token>/', verify_email, name='verify-email'),
    path('resend-verification/', resend_verification, name='resend-verification'),
    path('', include(router.urls)),
    path('notifications/', get_notifications, name='notifications'),
    path('notifications/<int:notification_id>/read/', mark_notification_read, name='notification-read'),
    path('notifications/mark-all-read/', mark_all_read, name='notifications-mark-all-read'),
]