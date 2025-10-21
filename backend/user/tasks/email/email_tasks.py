# tasks/email_tasks.py
from ...services.email_service import (
    InviteEmail,
    LoginNotificationEmail,
    VerificationEmail,
    PasswordResetEmail,
    WelcomeEmail,
    TenantInfoEmail,
)
from user import celery


@celery.task
def send_invite_email_task(
    email: str, role: str, inviter: str, token: str, current_app
):
    return InviteEmail(current_app).send(email, role, inviter, token)


@celery.task
def send_login_notification_task(email: str, current_app):
    return LoginNotificationEmail(current_app).send(email)


@celery.task
def send_verification_email_task(email: str, verification_code: int, current_app):
    return VerificationEmail(current_app).send(email, verification_code)


@celery.task
def send_password_reset_email_task(
    email: str,
    current_app,
    verification_code: str,
    user_name: str = None,
):
    return PasswordResetEmail(current_app).send(email, verification_code, user_name)


@celery.task
def send_welcome_email_task(email: str, current_app):
    return WelcomeEmail(current_app).send(email)


@celery.task
def send_tenant_info_email_task(email: str, role: str, tenant_id: str, current_app):
    return TenantInfoEmail(current_app).send(email, role, tenant_id)
