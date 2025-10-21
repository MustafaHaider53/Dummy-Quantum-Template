from backend.user.config import db
from backend.user.config import User
from backend.user.config import current_utc_time
from sqlalchemy import select

stmt = select(User).where(User.updated_at == None)
result = db.session.execute(stmt)       

for user in result.scalars():
    print(user)
    # user.updated_at = current_utc_time()
