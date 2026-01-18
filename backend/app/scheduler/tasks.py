from apscheduler.schedulers.background import BackgroundScheduler
from datetime import datetime
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.reminder import Reminder
from app.models.user import User
from app.utils.email import send_email, create_reminder_email
import asyncio


def check_and_send_reminders():
    """
    Background task to check for pending reminders and send email notifications.
    Runs every hour to check reminders that need to be sent.
    """
    db: Session = SessionLocal()
    
    try:
        # Get current time
        now = datetime.now()
        
        # Find reminders that need to be sent
        pending_reminders = db.query(Reminder).filter(
            Reminder.reminder_date <= now,
            Reminder.is_sent == False,
            Reminder.is_completed == False
        ).all()
        
        print(f"[Reminder Scheduler] Found {len(pending_reminders)} pending reminders")
        
        # Send email for each reminder
        for reminder in pending_reminders:
            try:
                # Get user information
                user = db.query(User).filter(User.id == reminder.user_id).first()
                
                if user and user.email:
                    # Create email content
                    subject, plain_body, html_body = create_reminder_email(
                        user.full_name,
                        reminder.title,
                        reminder.description or ""
                    )
                    
                    # Send email (using asyncio.run for async function)
                    success = asyncio.run(send_email(
                        to_email=user.email,
                        subject=subject,
                        body=plain_body,
                        html_body=html_body
                    ))
                    
                    if success:
                        # Mark reminder as sent
                        reminder.is_sent = True
                        print(f"[Reminder Scheduler] Sent reminder {reminder.id} to {user.email}")
                    else:
                        print(f"[Reminder Scheduler] Failed to send reminder {reminder.id}")
                else:
                    print(f"[Reminder Scheduler] User not found or no email for reminder {reminder.id}")
                    
            except Exception as e:
                print(f"[Reminder Scheduler] Error sending reminder {reminder.id}: {e}")
        
        # Commit changes
        db.commit()
        
    except Exception as e:
        print(f"[Reminder Scheduler] Error in check_and_send_reminders: {e}")
        db.rollback()
    finally:
        db.close()


# Create scheduler instance
scheduler = BackgroundScheduler()


def start_scheduler():
    """Start the background scheduler for reminders."""
    # Add job to run every hour
    scheduler.add_job(
        check_and_send_reminders,
        'interval',
        hours=1,
        id='reminder_checker',
        replace_existing=True
    )
    
    scheduler.start()
    print("[Reminder Scheduler] Started - checking reminders every hour")


def shutdown_scheduler():
    """Shutdown the background scheduler."""
    if scheduler.running:
        scheduler.shutdown()
        print("[Reminder Scheduler] Shutdown")
