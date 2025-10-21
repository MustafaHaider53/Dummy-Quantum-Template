# backend/wsgi.py
import os
import sys

# Add the current directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from backend import create_app  # Changed from 'from user import create_app'

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)
