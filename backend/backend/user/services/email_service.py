# services/email_service.py
import logging
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail, From, To, Subject, HtmlContent
import ssl
from datetime import datetime
from flask import current_app as app
from backend.config import Config

logger = logging.getLogger(__name__)


class EmailService:
    TEMPLATE_DIR = "emails/"

    def __init__(self):
        self.app = app
        self.sendgrid_api_key = app.config.get("SENDGRID_API_KEY")
        if not self.sendgrid_api_key:
            raise ValueError("SENDGRID_API_KEY environment variable is not set")

        self.sender_email = app.config.get("MAIL_DEFAULT_SENDER", "noreply@quantum.com")
        self.sender_name = app.config.get("MAIL_SENDER_NAME", "Quantum")

        # Disable SSL verification (only if absolutely necessary)
        ssl._create_default_https_context = ssl._create_unverified_context

    def _render_template(self, template_name, **context):
        import os
        from jinja2 import Environment, FileSystemLoader

        # Get the absolute path to templates
        template_dir = os.path.join(os.path.dirname(__file__), "..", "templates")
        env = Environment(loader=FileSystemLoader(template_dir))

        template = env.get_template(f"emails/{template_name}.html")
        return template.render(**context, current_year=datetime.now().year)

    def _send_email(self, to_email, subject, template_name, **template_context):
        try:
            html_content = self._render_template(template_name, **template_context)

            sg = SendGridAPIClient(api_key=self.sendgrid_api_key)

            message = Mail(
                from_email=From(self.sender_email, self.sender_name),
                to_emails=To(to_email),
                subject=Subject(subject),
                html_content=HtmlContent(html_content),
            )

            response = sg.send(message)

            if response.status_code == 202:
                logger.info(f"Email sent successfully to {to_email}")
                return True
            else:
                logger.error(
                    f"Failed to send email to {to_email}. Status code: {response.status_code}"
                )
                return False

        except Exception as e:
            if hasattr(e, "body"):
                logger.error(e.body.decode("utf-8"))
            logger.error(f"Error sending email to {to_email}: {str(e)}")
            raise


# services/email_service.py (continued)


class InviteEmail(EmailService):
    def send(self, email: str, role: str, inviter: str, token: str):
        subject = "You're invited to join Quantum Edge"
        invite_link = f"{Config.USER_INVITE_URL}{token}"

        return self._send_email(
            to_email=email,
            subject=subject,
            template_name="invite",
            role=role,
            inviter=inviter,
            invite_link=invite_link,
        )


class LoginNotificationEmail(EmailService):
    def send(self, email: str):
        subject = "Your Quantum Login Activity"
        return self._send_email(
            to_email=email,
            subject=subject,
            template_name="login_notification",
            login_time=datetime.now().strftime("%m-%d-%Y %H:%M:%S"),
        )


class VerificationEmail(EmailService):
    def send(self, email: str, verification_code: int):
        subject = "Your Quantum Verification Code"
        return self._send_email(
            to_email=email,
            subject=subject,
            template_name="verification",
            verification_code=verification_code,
        )


class PasswordResetEmail(EmailService):
    def send(self, email: str, verification_code: str, user_name: str = None):
        subject = "Password Reset Request"
        return self._send_email(
            to_email=email,
            subject=subject,
            template_name="password_reset",
            verification_code=verification_code,
            user_name=user_name,
        )


class WelcomeEmail(EmailService):
    def send(self, email: str):
        subject = "Welcome to Quantum!"
        return self._send_email(
            to_email=email,
            subject=subject,
            template_name="welcome",
            frontend_base_url=Config.FRONTEND_BASE_URL,
        )


class TenantInfoEmail(EmailService):
    def send(self, email: str, role: str, tenant_id: str):
        subject = "Your Tenant Information"
        return self._send_email(
            to_email=email,
            subject=subject,
            template_name="tenant_info",
            role=role,
            tenant_id=tenant_id,
        )
