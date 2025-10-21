# This is just for check local logs
# command: celery -A user.utilities.celery_worker.celery worker --loglevel=info


import os
import sys
from .celery_utils import make_celery

# Calculate the project root path
project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
if project_root not in sys.path:
    sys.path.insert(0, project_root)

try:
    from backend import create_app
except ModuleNotFoundError:
    # If running from backend directory, adjust the path
    sys.path.insert(0, os.path.abspath("."))
    from backend import create_app

flask_app = create_app()
celery = make_celery(flask_app)
