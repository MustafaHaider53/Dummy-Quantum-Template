# This is just for check local logs
# command: celery -A user.utilities.celery_worker.celery worker --loglevel=info

from user import create_app
from .celery_utils import make_celery

flask_app = create_app()
celery = make_celery(flask_app)
