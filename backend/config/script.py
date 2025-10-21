from config.app import create_app

from config.database import db
from config.user.models import User
from config.utils import current_utc_time
from sqlalchemy import select


def run():
    app = create_app()
    print("running")

    with app.app_context():
        task()
        print("running")

def task():
    stmt = select(User).where(User.updated_at == None)
    result = db.session.execute(stmt)

    for user in result.scalars():
        print(user)
        # user.updated_at = current_utc_time()
if __name__ == "__main__":
    run()
