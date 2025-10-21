"""
ASGI entrypoint for the application.

This file acts as an adapter, wrapping the WSGI Flask application
(from autoapp.py) so it can be served by an ASGI server like Uvicorn.
"""
from asgiref.wsgi import WsgiToAsgi
from autoapp import app as flask_app

# The 'app' variable is what Uvicorn will look for.
# WsgiToAsgi is the adapter that makes Flask compatible with Uvicorn.
app = WsgiToAsgi(flask_app)
