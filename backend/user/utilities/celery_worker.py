# backend/utilities/celery_worker.py
from celery import Celery
from flask import Flask

def create_celery_app(app: Flask = None) -> Celery:
    celery = Celery(
        __name__,
        broker='redis://localhost:6379/1',
        backend='redis://localhost:6379/2',
        include= ['user.tasks.email_service']
    )

    # Configure using modern settings
    celery.conf.update(
        task_serializer='json',
        result_serializer='json',
        accept_content=['json'],
        timezone='UTC',
        enable_utc=True
    )

    if app is not None:
        # Set up Flask application context
        class ContextTask(celery.Task):
            def __call__(self, *args, **kwargs):
                with app.app_context():
                    return self.run(*args, **kwargs)

        celery.Task = ContextTask
        celery.flask_app = app

    return celery

# Create celery instance without app context initially
# celery = create_celery_app()