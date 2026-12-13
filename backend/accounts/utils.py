import secrets
from django.core.mail import EmailMultiAlternatives
from django.conf import settings
from django.utils import timezone
from datetime import timedelta

def generate_token():
    return secrets.token_urlsafe(32)

# --- HELPER FUNCTION FOR THE EMAIL DESIGN ---
def get_html_template(title, greeting_name, body_content, cta_text=None, cta_url=None):
    """Generates a responsive, branded HTML email template."""
    button_html = ""
    if cta_text and cta_url:
        button_html = f"""
        <div style="text-align: center; margin: 30px 0;">
            <a href="{cta_url}" style="background-color: #3048F5; color: #ffffff; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; display: inline-block;">{cta_text}</a>
        </div>
        """

    # URL for your logo (must be accessible online)
    logo_url = f"{settings.FRONTEND_URL}/logo.png"

    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>{title}</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #F7F9FD; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F7F9FD; padding: 40px 20px;">
            <tr>
                <td align="center">
                    <table width="100%" max-width="600" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
                        
                        <!-- HEADER WITH LOGO -->
                        <tr>
                            <td align="center" style="background-color: #14264F; padding: 30px 20px;">
                                <img src="{logo_url}" alt="Data Obits Logo" width="60" style="display: block; margin-bottom: 15px;">
                                <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: 1px;">DATA OBITS INSTITUTE</h1>
                                <p style="color: #A5B4CB; margin: 5px 0 0 0; font-size: 12px; font-weight: 500; letter-spacing: 2px;">LEARN • ANALYSE • INNOVATE</p>
                            </td>
                        </tr>

                        <!-- BODY -->
                        <tr>
                            <td style="padding: 40px 30px; color: #333333; line-height: 1.6; font-size: 16px;">
                                <h2 style="color: #14264F; margin-top: 0; font-size: 22px;">Hi {greeting_name},</h2>
                                {body_content}
                                {button_html}
                            </td>
                        </tr>

                        <!-- FOOTER -->
                        <tr>
                            <td align="center" style="background-color: #F7F9FD; padding: 20px; border-top: 1px solid #E5E7EB;">
                                <p style="margin: 0; font-size: 12px; color: #6B7280;">
                                    &copy; {timezone.now().year} Data Obits Institute. All rights reserved.<br>
                                    If you have any questions, reply to this email or visit our dashboard.
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    """

# --- EMAIL FUNCTIONS ---

def send_welcome_email(user):
    subject = "Welcome to Data Obits Institute! 🎓"
    name = user.full_name or user.username
    
    body_content = """
    <p>Welcome to Data Obits Institute! We're thrilled to have you on board.</p>
    <p>Your account has been created successfully. You can now:</p>
    <ul style="color: #4B5563; padding-left: 20px;">
        <li style="margin-bottom: 8px;">Explore our industry-aligned data courses</li>
        <li style="margin-bottom: 8px;">Track your progress toward certification</li>
        <li style="margin-bottom: 8px;">Build a portfolio that gets you hired</li>
    </ul>
    <p>Your learning journey begins now. Let's turn data into insights!</p>
    """
    
    html_message = get_html_template(
        title=subject,
        greeting_name=name,
        body_content=body_content,
        cta_text="Go to Dashboard",
        cta_url=f"{settings.FRONTEND_URL}/app/dashboard"
    )

    msg = EmailMultiAlternatives(subject, "Welcome to Data Obits Institute!", settings.DEFAULT_FROM_EMAIL, [user.email])
    msg.attach_alternative(html_message, "text/html")
    msg.send(fail_silently=False)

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
    name = user.full_name or user.username
    
    body_content = """
    <p>Thank you for signing up. To ensure the security of your account and unlock all platform features, please verify your email address by clicking the button below.</p>
    <p style="font-size: 14px; color: #6B7280; margin-top: 20px;">If you didn't create this account, you can safely ignore this email.</p>
    """
    
    html_message = get_html_template(
        title=subject,
        greeting_name=name,
        body_content=body_content,
        cta_text="Verify My Email",
        cta_url=verify_url
    )

    msg = EmailMultiAlternatives(subject, "Please verify your email.", settings.DEFAULT_FROM_EMAIL, [user.email])
    msg.attach_alternative(html_message, "text/html")
    msg.send(fail_silently=False)


def send_password_reset_email(user):
    token = generate_token()
    user.reset_token = token
    user.reset_token_expires = timezone.now() + timedelta(hours=1)
    user.save(update_fields=["reset_token", "reset_token_expires"])

    reset_url = f"{settings.FRONTEND_URL}/reset-password/{token}"
    subject = "Reset your Data Obits password"
    name = user.full_name or user.username
    
    body_content = """
    <p>We received a request to reset the password for your Data Obits Institute account.</p>
    <p>Click the button below to set a new password. This link is valid for <strong>1 hour</strong>.</p>
    <p style="font-size: 14px; color: #6B7280; margin-top: 20px;">If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
    """
    
    html_message = get_html_template(
        title=subject,
        greeting_name=name,
        body_content=body_content,
        cta_text="Reset Password",
        cta_url=reset_url
    )

    msg = EmailMultiAlternatives(subject, "Password reset request.", settings.DEFAULT_FROM_EMAIL, [user.email])
    msg.attach_alternative(html_message, "text/html")
    msg.send(fail_silently=False)


def send_password_changed_email(user):
    subject = "Your Data Obits password has been changed"
    name = user.full_name or user.username
    
    body_content = """
    <p>This is a confirmation that the password for your Data Obits Institute account has been successfully changed.</p>
    <p style="padding: 15px; background-color: #FEF2F2; border-left: 4px solid #EF4444; color: #991B1B; border-radius: 4px;">
        <strong>Didn't make this change?</strong><br>
        If you did not authorize this change, please contact our support team immediately to secure your account.
    </p>
    """
    
    html_message = get_html_template(
        title=subject,
        greeting_name=name,
        body_content=body_content,
        cta_text="Go to Settings",
        cta_url=f"{settings.FRONTEND_URL}/app/settings"
    )

    msg = EmailMultiAlternatives(subject, "Your password was changed.", settings.DEFAULT_FROM_EMAIL, [user.email])
    msg.attach_alternative(html_message, "text/html")
    msg.send(fail_silently=False)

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
    name = user.full_name or user.username
    
    price_line = f"<p style='font-size: 18px; font-weight: bold; color: #14264F;'>Amount Paid: ₦{amount:,.0f}</p>" if amount else "<p style='font-size: 18px; font-weight: bold; color: #059669;'>Free Course Enrollment</p>"
    
    body_content = f"""
    <p>You're officially enrolled in:</p>
    <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
        <h2 style="margin: 0; color: #3048F5; font-size: 20px;">📚 {course.title}</h2>
        {price_line}
    </div>
    <p>Your first 3 lessons are unlocked. You can start learning immediately by clicking the button below.</p>
    <p style="font-size: 14px; color: #6B7280; margin-top: 20px;">If you have any questions, reply to this email or message us from your dashboard.</p>
    """
    
    html_message = get_html_template(
        title=subject,
        greeting_name=name,
        body_content=body_content,
        cta_text="Start Learning Now",
        cta_url=f"{settings.FRONTEND_URL}/app/courses/{course.slug}"
    )

    msg = EmailMultiAlternatives(subject, f"You are enrolled in {course.title}.", settings.DEFAULT_FROM_EMAIL, [user.email])
    msg.attach_alternative(html_message, "text/html")
    msg.send(fail_silently=False)

    from core.utils import create_notification
    create_notification(
        user=user,
        notification_type="payment_success" if amount else "welcome",
        title=f"Enrolled in {course.title}",
        message="Your first lessons are unlocked. Start learning now.",
        target_url=f"/app/courses/{course.slug}",
    )
