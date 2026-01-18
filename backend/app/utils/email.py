import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import List
from app.core.config import settings


async def send_email(
    to_email: str,
    subject: str,
    body: str,
    html_body: str = None
) -> bool:
    """
    Send an email using SMTP.
    
    Args:
        to_email: Recipient email address
        subject: Email subject
        body: Plain text email body
        html_body: Optional HTML email body
        
    Returns:
        True if email sent successfully, False otherwise
    """
    try:
        # Create message
        msg = MIMEMultipart('alternative')
        msg['From'] = settings.SMTP_FROM
        msg['To'] = to_email
        msg['Subject'] = subject
        
        # Attach plain text
        text_part = MIMEText(body, 'plain')
        msg.attach(text_part)
        
        # Attach HTML if provided
        if html_body:
            html_part = MIMEText(html_body, 'html')
            msg.attach(html_part)
        
        # Connect to SMTP server and send
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
            server.starttls()
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            server.send_message(msg)
        
        return True
    except Exception as e:
        print(f"Failed to send email: {e}")
        return False


def create_reminder_email(user_name: str, reminder_title: str, reminder_description: str) -> tuple:
    """
    Create reminder email content.
    
    Args:
        user_name: Name of the user
        reminder_title: Title of the reminder
        reminder_description: Description of the reminder
        
    Returns:
        Tuple of (subject, plain_body, html_body)
    """
    subject = f"PawConnect Reminder: {reminder_title}"
    
    plain_body = f"""
Hello {user_name},

This is a reminder from PawConnect:

{reminder_title}

{reminder_description}

Best regards,
PawConnect Team
    """
    
    html_body = f"""
    <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #4CAF50;">PawConnect Reminder</h2>
                <p>Hello {user_name},</p>
                <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #4CAF50; margin: 20px 0;">
                    <h3 style="margin-top: 0;">{reminder_title}</h3>
                    <p>{reminder_description}</p>
                </div>
                <p>Best regards,<br>PawConnect Team</p>
            </div>
        </body>
    </html>
    """
    
    return subject, plain_body, html_body
