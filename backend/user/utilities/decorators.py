# import functools
# from typing import Callable
# from flask import request, g
# from werkzeug.exceptions import Unauthorized
# from ..extensions import db
# from ..utilities.token import decode_token
# from ..models.user import User
# from ..models.tenant import Tenant
# from ..controllers.auth_controller import fetch_user_by_id

# def login_required(f: Callable) -> Callable:
#     @functools.wraps(f)
#     def decorated_function(*args, **kwargs):
#         auth_header = request.headers.get('Authorization')
        
#         if not auth_header:
#             raise Unauthorized('No authorization header')
            
#         try:
#             # Extract token from "Bearer <token>"
#             auth_type, token = auth_header.split(' ')
#             if auth_type.lower() != 'bearer':
#                 raise Unauthorized('Invalid authorization type')
                
#             # Decode and validate token
#             payload = decode_token(token)
            
#             # Set user info in flask g object
#             user_id = payload.get('user_id')
#             user = fetch_user_by_id(user_id, db.session)
#             g.user = user

#         except Exception as e:
#             raise Unauthorized('Invalid or expired token')
        
#         return f(*args, **kwargs)
            
#     return decorated_function
