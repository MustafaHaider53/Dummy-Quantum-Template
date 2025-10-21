from backend.extensions import db
from backend.utilities.exceptions import CustomException
from ..models.household import Household
from user.models.user import User
from ..schema.budgeting import HouseholdCreateRequest, HouseholdMemberRequest
from flask import g
import datetime as dt

class HouseholdService:
    @staticmethod
    def create_household(data: HouseholdCreateRequest):
        """Create a new household with current user as primary"""
        if g.user.household:
            raise CustomException("User already belongs to a household", 400)
        
        household = Household(
            name=data.name,
            primary_user_id=g.user.id
        )
        db.session.add(household)
        db.session.flush()  # Generate the ID
        
        g.user.household = household
        db.session.commit()

        return {
            "id": household.id,
            "name": household.name,
            "primary_user_id": household.primary_user_id,
            "created_at": household.created_at.isoformat()
        }

    @staticmethod
    def add_household_member(data: HouseholdMemberRequest):
        """Add user to current user's household"""
        if not g.user.household or g.user.id != g.user.household.primary_user_id:
            raise CustomException("Not authorized to add members", 403)
        
        new_member = User.query.filter_by(email=data.email).first()
        if not new_member:
            raise CustomException("User not found", 404)
        
        if new_member.household:
            raise CustomException("User already belongs to a household", 400)
        
        new_member.household = g.user.household
        db.session.commit()
        
        return {
            "user_id": new_member.id,
            "email": new_member.email,
            "name": new_member.full_name,
            "joined_at": dt.datetime.utcnow().isoformat()
        }

    @staticmethod
    def get_household_details():
        """Get current user's household details"""
        if not g.user.household:
            raise CustomException("No household found", 404)
        
        household = g.user.household
        return {
            "id": household.id,
            "name": household.name,
            "primary_user_id": household.primary_user_id,
            "member_count": len(household.members),
            "created_at": household.created_at.isoformat()
        }

    @staticmethod
    def list_household_members():
        """List all members of current user's household"""
        if not g.user.household:
            raise CustomException("No household found", 404)
        
        return [{
            "user_id": member.id,
            "email": member.email,
            "name": member.full_name,
            "joined_at": member.household_joined_at.isoformat()
        } for member in g.user.household.members]

    @staticmethod
    def remove_household_member(member_id: str):
        """Remove member from household (primary user only)"""
        if not g.user.household or g.user.id != g.user.household.primary_user_id:
            raise CustomException("Not authorized", 403)
        
        member = User.query.get(member_id)
        if not member or member.household_id != g.user.household_id:
            raise CustomException("Member not found", 404)
        
        member.household = None
        db.session.commit()
        return True

# Controller functions for routes
def create_household(data):
    return HouseholdService.create_household(data)

def add_household_member(data):
    return HouseholdService.add_household_member(data)

def get_household_details():
    return HouseholdService.get_household_details()

def list_household_members():
    return HouseholdService.list_household_members()

def remove_household_member(member_id):
    HouseholdService.remove_household_member(member_id)
    return ""