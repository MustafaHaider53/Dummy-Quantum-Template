# -*- coding: utf-8 -*-
"""Database module, including the SQLAlchemy database object and DB-related utilities."""
import datetime as dt
from typing import TypeVar, Optional, List
import uuid
from sqlalchemy import DateTime, text
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session
from sqlalchemy import select
from flask_sqlalchemy import SQLAlchemy

from config.utils import current_utc_time


class Base(DeclarativeBase):
    """Base class for all models."""
    pass


# Create the SQLAlchemy instance
db = SQLAlchemy(model_class=Base)

T = TypeVar("T", bound="PkModel")


class PkModel(Base):
    """Base model class that includes CRUD convenience methods, plus adds a 'primary key' column named ``id``."""

    __abstract__ = True
    id: Mapped[int] = mapped_column(primary_key=True, default=lambda: str(uuid.uuid4()))
    created_at: Mapped[dt.datetime] = mapped_column(DateTime, nullable=False, default=current_utc_time)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime, nullable=False, default=current_utc_time, onupdate=current_utc_time, server_default = text("CURRENT_TIMESTAMP"))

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
        if isinstance(record_id, str) and record_id.isdigit():
            record_id = int(record_id)
        elif isinstance(record_id, (int, float)):
            record_id = int(record_id)
        else:
            return None
        
        return db.session.get(cls, record_id)

    @classmethod
    def get_by_ids(cls: type[T], record_ids: List[int]) -> List[T]:
        """Get multiple records by IDs efficiently."""
        stmt = select(cls).where(cls.id.in_(record_ids))
        return list(db.session.scalars(stmt))

    @classmethod
    def get_paginated(cls: type[T], page: int = 1, per_page: int = 20, **filters) -> "Pagination":
        """Get paginated results with optional filters."""
        stmt = select(cls)
        for key, value in filters.items():
            if hasattr(cls, key):
                stmt = stmt.where(getattr(cls, key) == value)
        
        # Use Flask-SQLAlchemy's paginate method
        return db.paginate(stmt, page=page, per_page=per_page, error_out=False)
