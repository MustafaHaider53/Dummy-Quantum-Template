# tasks/email_tasks.py
from ...services.email_service import (
    InviteEmail,
    LoginNotificationEmail,
    VerificationEmail,
    PasswordResetEmail,
    WelcomeEmail,
    TenantInfoEmail,
)
from backend import celery


@celery.task
def send_invite_email_task(email: str, role: str, inviter: str, token: str):
    return InviteEmail().send(email, role, inviter, token)


@celery.task
def send_login_notification_task(email: str):
    return LoginNotificationEmail().send(email)


@celery.task
def send_verification_email_task(email: str, verification_code: int):
    return VerificationEmail().send(email, verification_code)


@celery.task
def send_password_reset_email_task(
    email: str,
    verification_code: str,
    user_name: str = None,
):
    return PasswordResetEmail().send(email, verification_code, user_name)


@celery.task
def send_welcome_email_task(email: str):
    return WelcomeEmail().send(email)


@celery.task
def send_tenant_info_email_task(email: str, role: str, tenant_id: str):
    return TenantInfoEmail().send(email, role, tenant_id)
