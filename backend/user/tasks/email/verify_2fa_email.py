import logging
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail, From, To, Subject, PlainTextContent, HtmlContent
from flask import current_app
import ssl
import os
from datetime import datetime
from user import celery
logger = logging.getLogger(__name__)


import logging
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail, From, To, Subject, PlainTextContent, HtmlContent
from flask import current_app
import ssl
import os
from datetime import datetime
from user import celery
logger = logging.getLogger(__name__)

@celery.task
def send_verification_email(email: str, verification_code: int):
    try:
        sendgrid_api_key = current_app.config.get('SENDGRID_API_KEY')
        if not sendgrid_api_key:
            raise ValueError("SENDGRID_API_KEY environment variable is not set")
        ssl._create_default_https_context = ssl._create_unverified_context
        sg = SendGridAPIClient(api_key=sendgrid_api_key)
        
        subject = "Welcome to Quantum!"
        sender_email = current_app.config.get('MAIL_DEFAULT_SENDER', 'noreply@yourapp.com')
        
        greeting = f"Hello,"
        
        plain_text_content = f"""
{greeting}

Your verification code is: {verification_code}
    
    This code will expire in 10 minutes.
    
    If you didn't request this, please ignore this email.

Best regards,
Quantum
        """.strip()
        
        html_content = f"""
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Welcome to Quantum</title>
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
        .welcome-header {{
            color: #007bff;
            text-align: center;
            margin-bottom: 30px;
        }}
        .cta-button {{
            background-color: #007bff;
            color: white;
            padding: 15px 30px;
            text-decoration: none;
            border-radius: 5px;
            display: inline-block;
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
        <h1 class="welcome-header">Welcome Quantum!</h1>
        <p>{greeting}</p>
        
        <p>Your verification code is: {verification_code}
    
        <p>This code will expire in 10 minutes.</p>
    
        <p>If you didn't request this, please ignore this email.</p>
        </p>
        
        <p>Best regards,<br>Quantum</p>
    </div>
    
    <div class="footer">
        <p>This is an automated email. Please do not reply to this message.</p>
    </div>
</body>
</html>
        """.strip()
        
        message = Mail(
            from_email=From(sender_email, "Quantum"),
            to_emails=To(email),
            subject=Subject(subject),
            plain_text_content=PlainTextContent(plain_text_content),
            html_content=HtmlContent(html_content)
        )
        
        response = sg.send(message)
        
        if response.status_code == 202:
            logger.info(f"Welcome email sent successfully to {email}")
        else:
            logger.error(f"Failed to send welcome email to {email}. Status code: {response.status_code}")
            raise Exception(f"SendGrid API returned status code: {response.status_code}")
            
    except Exception as e:
        logger.error(f"Error sending password reset email to {email}: {str(e)}")
        raise

