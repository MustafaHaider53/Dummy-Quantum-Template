import logging
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail, From, To, Subject, HtmlContent
from flask import current_app
import ssl
from user import celery

logger = logging.getLogger(__name__)


@celery.task
def send_invite_email_tasks(email: str, role: str, inviter: str, token: str):
    try:
        sendgrid_api_key = current_app.config.get("SENDGRID_API_KEY")
        sender_email = current_app.config.get(
            "MAIL_DEFAULT_SENDER", "noreply@quantum.com"
        )
        ssl._create_default_https_context = ssl._create_unverified_context
        sg = SendGridAPIClient(api_key=sendgrid_api_key)

        invite_link = (
            f"https://quantum-edge-shibbal66s-projects.vercel.app/signup/?token={token}"
        )

        subject = "You're invited to join Quantum Edge"
        html_content = f"""
        <p>Hello,</p>
        <p>You has been invited to join you at Quantum Edge. . Click the link below to accept the invitation:</p>
        <a href="{invite_link}">{invite_link}</a>
        <p>This link will expire in 24 hours.</p>
        """

        message = Mail(
            from_email=From(sender_email, "Quantum Support"),
            to_emails=To(email),
            subject=Subject(subject),
            html_content=HtmlContent(html_content),
        )

        sg.send(message)
        logger.info(f"Invite email sent to {email}")
    except Exception as e:
        logger.error(f"Failed to send invite email: {str(e)}")
        raise


@celery.task
def send_tenant_info_email_tasks(email: str, role: str, tenant_id: str):
    try:
        sendgrid_api_key = current_app.config.get("SENDGRID_API_KEY")
        sender_email = current_app.config.get(
            "MAIL_DEFAULT_SENDER", "noreply@quantum.com"
        )
        ssl._create_default_https_context = ssl._create_unverified_context
        sg = SendGridAPIClient(api_key=sendgrid_api_key)

        subject = "You're invited to join Quantum Edge"
        html_content = f"""
        <p>Hello,</p>
        <p>You has been added into the tenant: {tenant_id} as a {role}</p>
        """

        message = Mail(
            from_email=From(sender_email, "Quantum Support"),
            to_emails=To(email),
            subject=Subject(subject),
            html_content=HtmlContent(html_content),
        )

        sg.send(message)
        logger.info(f"Invite email sent to {email}")
    except Exception as e:
        logger.error(f"Failed to send invite email: {str(e)}")
        raise
