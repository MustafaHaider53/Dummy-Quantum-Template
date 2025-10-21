from backend.budget.controllers.budgeting import Budgeting
from backend.utilities.exceptions import CustomException
from ..filter.property import (
    get_properties,
    FilterParams as PropertyFilterParams,
)
from ..schema.property import (
    PropertyCreate,
    PropertyResponse,
    PropertyUpdate,
)
from backend.extensions import db
from ..models import Property
from uuid import UUID


class PropertyController:
    @staticmethod
    def create_property(data: PropertyCreate) -> PropertyResponse:
        user_id = Budgeting.get_user_id_for_query()
        property_query = get_properties(
            PropertyFilterParams(address=data.address, owner_id=user_id)
        )
        property = db.session.execute(property_query).first()
        if property:
            raise CustomException("Property with this name already exists", 400)
        property_data = data.model_dump(
            exclude={"id", "is_delete", "created_at", "updated_at"}
        )
        property_data["owner_id"] = user_id

        new_property = Property(**property_data)
        db.session.add(new_property)
        db.session.commit()

        return PropertyResponse.from_orm(new_property)

    @staticmethod
    def update_property(property_id: str, data: PropertyUpdate) -> PropertyResponse:
        user_id = Budgeting.get_user_id_for_query()
        property_query = get_properties(
            PropertyFilterParams(id=property_id, owner_id=user_id)
        )
        property = db.session.execute(property_query).scalars().first()

        if not property:
            raise CustomException("Property not found", 404)

        update_data = data.model_dump(exclude_unset=True)

        # Update the property fields
        for field, value in update_data.items():
            setattr(property, field, value)

        db.session.commit()
        db.session.refresh(property)

        return PropertyResponse.from_orm(property)

    @staticmethod
    def delete_property(property_id: UUID):
        user_id = Budgeting.get_user_id_for_query()
        property_query = get_properties(
            PropertyFilterParams(id=property_id, owner_id=user_id)
        )
        property = db.session.execute(property_query).scalars().first()
        if not property:
            raise CustomException("Property not found", 404)
        property.is_delete = True
        db.session.commit()

        return {"message": "Property deleted successfully"}

    @staticmethod
    def list_properties() -> list[PropertyResponse]:
        user_id = Budgeting.get_user_id_for_query()
        property_query = get_properties(PropertyFilterParams(owner_id=user_id))
        properties = db.session.execute(property_query).scalars().all()

        return [PropertyResponse.from_orm(prop) for prop in properties]


def create_property(data: PropertyCreate) -> PropertyResponse:
    return PropertyController.create_property(data)


def update_property(property_id: int, data: PropertyUpdate) -> PropertyResponse:
    return PropertyController.update_property(property_id, data)


def delete_property(property_id: int):
    return PropertyController.delete_property(property_id)


def list_properties() -> list[PropertyResponse]:
    return PropertyController.list_properties()
