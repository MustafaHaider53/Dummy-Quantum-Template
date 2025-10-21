# backend/models/common.py
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import DateTime, text
from sqlalchemy.orm import Mapped, mapped_column
import datetime as dt
from typing import TypeVar, Optional, List
import uuid
from ..extensions import db

T = TypeVar("T", bound="PkModel")


class PkModel(db.Model):
    """Base model class that includes CRUD convenience methods."""

    __abstract__ = True

    # Fix the ID column - use string for UUID or int for auto-increment
    id: Mapped[str] = mapped_column(primary_key=True, default=lambda: str(uuid.uuid4()))
    created_at: Mapped[dt.datetime] = mapped_column(DateTime, nullable=False, default=dt.datetime.utcnow)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime, nullable=False, default=dt.datetime.utcnow,
                                                    onupdate=dt.datetime.utcnow)

    @classmethod
    def create(cls, **kwargs) -> "PkModel":
        """Create a new record and save it to the database."""
        instance = cls(**kwargs)
        return instance.save()

    def update(self, commit: bool = True, **kwargs) -> "PkModel":
        """Update specific fields of a record."""
        for attr, value in kwargs.items():
            setattr(self, attr, value)
        if commit:
            return self.save()
        return self

    def save(self, commit: bool = True) -> "PkModel":
        """Save the record."""
        db.session.add(self)
        if commit:
            db.session.commit()
        return self

    def delete(self, commit: bool = True) -> None:
        """Remove the record from the database."""
        db.session.delete(self)
        if commit:
            db.session.commit()

    @classmethod
    def get_by_id(cls: type[T], record_id) -> Optional[T]:
        """Get record by ID."""
        return db.session.get(cls, record_id)

    @classmethod
    def get_by_ids(cls: type[T], record_ids: List[str]) -> List[T]:
        """Get multiple records by IDs efficiently."""
        return db.session.query(cls).filter(cls.id.in_(record_ids)).all()

    @classmethod
    def get_paginated(cls: type[T], page: int = 1, per_page: int = 20, **filters):
        """Get paginated results with optional filters."""
        query = db.session.query(cls)
        for key, value in filters.items():
            if hasattr(cls, key):
                query = query.filter(getattr(cls, key) == value)

        return query.paginate(page=page, per_page=per_page, error_out=False)