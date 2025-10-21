# from celery import Celery


# def make_celery(app):
#     """Create Celery instance and configure it with Flask app context"""
#     celery = Celery(
#         app.import_name,
#         backend=app.config.get("CELERY_RESULT_BACKEND", "redis://localhost:6379/1"),
#         broker=app.config.get("CELERY_BROKER_URL", "redis://localhost:6379/2"),
#         include=["user.tasks"],  # Include your tasks module
#     )

#     # Update configuration with Flask app config
#     celery.conf.update(
#         task_serializer="json",
#         accept_content=["json"],
#         result_serializer="json",
#         timezone="UTC",
#         enable_utc=True,
#         task_track_started=True,
#         task_time_limit=30 * 60,  # 30 minutes
#         task_soft_time_limit=25 * 60,  # 25 minutes
#         worker_prefetch_multiplier=1,
#         worker_max_tasks_per_child=1000,
#     )

#     # Bind Celery to Flask app context
#     class ContextTask(celery.Task):
#         """Make celery tasks work with Flask app context"""

#         def __call__(self, *args, **kwargs):
#             with app.app_context():
#                 return self.run(*args, **kwargs)

#     celery.Task = ContextTask
#     return celery
from celery import Celery, Task
from flask import Flask


def celery_init_app(app: Flask) -> Celery:
    class FlaskTask(Task):
        def __call__(self, *args: object, **kwargs: object) -> object:
            with app.app_context():
                return self.run(*args, **kwargs)

    celery_app = Celery(app.name, task_cls=FlaskTask)
    celery_app.config_from_object(app.config["CELERY"])
    celery_app.set_default()
    app.extensions["celery"] = celery_app
    return celery_app
