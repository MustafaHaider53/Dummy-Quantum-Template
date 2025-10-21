from sqlalchemy import Enum


class Groups(Enum):
    """Permission levels for role hierarchy."""
    ADVISOR = 1
    PARTNER = 2
    ADMIN = 3
