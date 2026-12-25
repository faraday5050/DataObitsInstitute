from .models import Notification


def create_notification(user, notification_type, title, message, target_url=""):
    """
    Creates an in-app notification for a user.
    Also optionally triggers activity events elsewhere.
    """
    try:
        return Notification.objects.create(
            user=user,
            notification_type=notification_type,
            title=title,
            message=message,
            target_url=target_url,
        )
    except Exception as e:
        print(f"NOTIFICATION ERROR: {e}")
        return None

from django.core.cache import cache

def invalidate_dashboard_cache(user_id):
    cache.delete(f"student_dashboard_v1_{user_id}")
