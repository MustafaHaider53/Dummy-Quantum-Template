import logging
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail, From, To, Subject, PlainTextContent, HtmlContent
from flask import current_app
import ssl
from user import celery

logger = logging.getLogger(__name__)


@celery.task
def send_password_reset_email_tasks(
    email: str, verification_code: str, user_name: str = None
):
    try:
        sendgrid_api_key = current_app.config.get("SENDGRID_API_KEY")
        if not sendgrid_api_key:
            raise ValueError("SENDGRID_API_KEY environment variable is not set")
        # Create SendGrid client
        ssl._create_default_https_context = ssl._create_unverified_context
        sg = SendGridAPIClient(api_key=sendgrid_api_key)
        
        subject = "Password Reset Verification Code"
        sender_email = current_app.config.get('MAIL_DEFAULT_SENDER', 'noreply@yourapp.com')
        
        greeting = f"Hello,"
        # move emails to templates folder write html 
        plain_text_content = f"""
{greeting}

We received a request to reset your password. Please use the following verification code to reset your password:

Verification Code: {verification_code}

This code will expire in 30 minutes.

If you did not request a password reset, please ignore this email.

Best regards,
Your App Team
        """.strip()

        # HTML content
        html_content = f"""
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Password Reset Verification</title>
    <style>
        body {{
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }}
        .container {{
            background-color: #f9f9f9;
            border-radius: 10px;
            padding: 30px;
            margin: 20px 0;
        }}
        .verification-code {{
            background-color: #007bff;
            color: white;
            padding: 15px 25px;
            font-size: 24px;
            font-weight: bold;
            text-align: center;
            border-radius: 5px;
            margin: 20px 0;
            letter-spacing: 2px;
        }}
        .warning {{
            background-color: #fff3cd;
            border: 1px solid #ffeaa7;
            color: #856404;
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
        }}
        .footer {{
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            color: #666;
            font-size: 12px;
        }}
    </style>
</head>
<body>
    <div class="container">
        <h2>Password Reset Verification</h2>
        <p>{greeting}</p>

        <p>We received a request to reset your password. Please use the following verification code to reset your password:</p>

        <div class="verification-code">
            {verification_code}
        </div>

        <div class="warning">
            <strong>Important:</strong> This code will expire in 30 minutes.
        </div>

        <p>If you did not request a password reset, please ignore this email.</p>

        <p>Best regards,<br>Quantum</p>
    </div>

    <div class="footer">
        <p>This is an automated email. Please do not reply to this message.</p>
    </div>
</body>
</html>
        """.strip()

        # Create the email
        message = Mail(
            from_email=From(sender_email, "Quantum"),
            to_emails=To(email),
            subject=Subject(subject),
            plain_text_content=PlainTextContent(plain_text_content),
            html_content=HtmlContent(html_content),
        )

        # Send the email
        response = sg.send(message)

        if response.status_code == 202:
            logger.info(f"Password reset email sent successfully to {email}")
        else:
            logger.error(
                f"Failed to send email to {email}. Status code: {response.status_code}"
            )
            raise Exception(
                f"SendGrid API returned status code: {response.status_code}"
            )

    except Exception as e:
        logger.error(f"Error sending password reset email to {email}: {str(e)}")
        raise
