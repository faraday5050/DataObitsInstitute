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
            
            # Extract HTML content if it exists
            html_content = None
            if message.alternatives:
                for content, mimetype in message.alternatives:
                    if mimetype == 'text/html':
                        html_content = content
                        break
            
            # Prepare the Brevo payload
            email_payload = {
                "to": to,
                "sender": sender,
                "subject": message.subject,
            }

            if html_content:
                # If HTML exists, send it as htmlContent
                email_payload["htmlContent"] = html_content
                email_payload["textContent"] = message.body # Keep plain text as fallback
            else:
                # If no HTML, just send plain text
                email_payload["textContent"] = message.body

            send_smtp_email = sib_api_v3_sdk.SendSmtpEmail(**email_payload)

            try:
                api_instance.send_transac_email(send_smtp_email)
                sent_count += 1
            except ApiException as e:
                if not self.fail_silently:
                    raise e
        return sent_count
