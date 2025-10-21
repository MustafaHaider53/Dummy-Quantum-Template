from celery import shared_task
from flask import current_app
from ..extensions import mail
from flask_mail import Message
import logging

logger = logging.getLogger(__name__)

@shared_task(bind=True, max_retries=3)
def send_password_reset_email(self, email: str, reset_link: str):
    """Production-ready email task with Flask-Mail"""
    try:
        msg = Message(
            "Password Reset Request",
            sender=current_app.config['MAIL_DEFAULT_SENDER'],
            recipients=[email],
            html=f"""
            <h1>Password Reset</h1>
            <p>Click <a href="{reset_link}">here</a> to reset your password.</p>
            <p>This link expires in 30 minutes.</p>
            """
        )
        mail.send(msg)
        logger.info(f"Password reset email sent to {email}")
    except Exception as e:
        logger.error(f"Failed to send email to {email}: {str(e)}")
        raise self.retry(exc=e, countdown=60)