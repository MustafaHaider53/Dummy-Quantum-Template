from config.database import db
from config.user.models import User
from config.utils import current_utc_time
from sqlalchemy import select

stmt = select(User).where(User.updated_at == None)
result = db.session.execute(stmt)       

for user in result.scalars():
    print(user)
    # user.updated_at = current_utc_time()
