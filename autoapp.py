"""Create an application instance."""
from backend.app import create_app

# Create the main Flask application instance
app = create_app()

# Expose the Celery instance for the CLI
celery = app.extensions["celery"]
