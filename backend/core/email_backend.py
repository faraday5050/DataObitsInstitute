import os
import sib_api_v3_sdk
from sib_api_v3_sdk.rest import ApiException
from django.core.mail.backends.base import BaseEmailBackend
from django.conf import settings

class BrevoBackend(BaseEmailBackend):
    def __init__(self, fail_silently=False, **kwargs):
        super().__init__(fail_silently=fail_silently)
        self.api_key = getattr(settings, "BREVO_API_KEY", os.getenv("BREVO_API_KEY"))
        if not self.api_key:
            raise ValueError("BREVO_API_KEY is not set.")
        
        self.configuration = sib_api_v3_sdk.Configuration()
        self.configuration.api_key['api-key'] = self.api_key

    def send_messages(self, email_messages):
        if not email_messages:
            return 0

        api_instance = sib_api_v3_sdk.TransactionalEmailsApi(sib_api_v3_sdk.ApiClient(self.configuration))
        sent_count = 0

        for message in email_messages:
            sender_email = message.from_email or settings.DEFAULT_FROM_EMAIL
            
            sender = {"email": sender_email, "name": "Data Obits Institute"}
            to = [{"email": email} for email in message.to]
            
            # --- NEW LOGIC TO EXTRACT HTML ---
            html_content = None
            if message.alternatives:
                for content, mimetype in message.alternatives:
                    if mimetype == 'text/html':
                        html_content = content
                        break
            
            # --- BUILD PAYLOAD EXACTLY AS YOUR ORIGINAL CODE DID ---
            send_smtp_email = sib_api_v3_sdk.SendSmtpEmail(
                to=to,
                sender=sender,
                subject=message.subject,
                text_content=message.body,
                html_content=html_content # <-- ADDED THIS LINE ONLY
            )

            try:
                api_instance.send_transac_email(send_smtp_email)
                sent_count += 1
            except ApiException as e:
                if not self.fail_silently:
                    raise e
        return sent_count
