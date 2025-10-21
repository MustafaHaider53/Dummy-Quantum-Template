from celery import Celery

celery = Celery(
    __name__,
    broker='redis://localhost:6379/1',
    backend='redis://localhost:6379/2',

)

def init_celery(app):
    celery.conf.update(
        task_serializer='json',
        accept_content=['json'],
        result_serializer='json',
        timezone='UTC',
        enable_utc=True
    )
    
    # Set up Flask application context
    class ContextTask(celery.Task):
        def __call__(self, *args, **kwargs):
            with app.app_context():
                return self.run(*args, **kwargs)

    celery.Task = ContextTask
    
    celery.flask_app = app
