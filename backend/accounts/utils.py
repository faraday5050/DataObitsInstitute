import secrets
from django.core.mail import send_mail
from django.conf import settings
from django.utils import timezone
from datetime import timedelta


def generate_token():
    return secrets.token_urlsafe(32)


def send_welcome_email(user):
    subject = "Welcome to Data Obits Institute!"
    message = f"""
Hi {user.full_name or user.username},

Welcome to Data Obits Institute! 🎓

Your account has been created successfully. You can now:
- Explore our industry-aligned data courses
- Track your progress toward certification
- Build a portfolio that gets you hired

Get started: {settings.FRONTEND_URL}/app/dashboard

Your learning journey begins now.

— The Data Obits Institute Team
"""
    send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [user.email], fail_silently=False)
    from core.utils import create_notification
    create_notification(
        user=user,
        notification_type="welcome",
        title="Welcome to Data Obits Institute! 🎓",
        message="Start your first course to unlock your full learning journey.",
        target_url="/app/courses",
    )


def send_verification_email(user):
    token = generate_token()
    user.verification_token = token
    user.save(update_fields=["verification_token"])

    verify_url = f"{settings.FRONTEND_URL}/verify-email/{token}"
    subject = "Verify your Data Obits Institute account"
    message = f"""
Hi {user.full_name or user.username},

Please verify your email address by clicking the link below:

{verify_url}

If you didn't create this account, please ignore this email.

— Data Obits Institute
"""
    send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [user.email], fail_silently=False)


def send_password_reset_email(user):
    token = generate_token()
    user.reset_token = token
    user.reset_token_expires = timezone.now() + timedelta(hours=1)
    user.save(update_fields=["reset_token", "reset_token_expires"])

    reset_url = f"{settings.FRONTEND_URL}/reset-password/{token}"
    subject = "Reset your Data Obits password"
    message = f"""
Hi {user.full_name or user.username},

You requested a password reset. Click the link below to set a new password:

{reset_url}

This link expires in 1 hour. If you didn't request this, please ignore this email.

— Data Obits Institute
"""
    send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [user.email], fail_silently=False)


def send_password_changed_email(user):
    subject = "Your Data Obits password has been changed"
    message = f"""
Hi {user.full_name or user.username},

Your account password was just changed successfully.

If you made this change, you can ignore this email.
If you did NOT make this change, contact support immediately.

— Data Obits Institute
"""
    send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [user.email], fail_silently=False)

    from core.utils import create_notification
    create_notification(
        user=user,
        notification_type="password_changed",
        title="Password changed",
        message="Your account password was updated successfully.",
        target_url="/app/settings",
    )

def send_enrollment_confirmation_email(user, course, amount=None):
    subject = f"🎉 You're enrolled in {course.title}!"
    price_line = f"💰 Amount paid: ₦{amount:,.0f}\n" if amount else "💸 Free course enrollment\n"
    message = f"""
Hi {user.full_name or user.username},

You're officially enrolled in:

📚 {course.title}
{price_line}
Your first 3 lessons are unlocked. Start learning now:

{settings.FRONTEND_URL}/app/courses/{course.slug}

If you have any questions, reply to this email or message us from the dashboard.

— The Data Obits Institute Team
"""
    send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [user.email], fail_silently=False)

    from core.utils import create_notification
    create_notification(
        user=user,
        notification_type="payment_success" if amount else "welcome",
        title=f"Enrolled in {course.title}",
        message="Your first lessons are unlocked. Start learning now.",
        target_url=f"/app/courses/{course.slug}",
    )