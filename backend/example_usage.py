#!/usr/bin/env python3
"""
Example usage of the Role-Based Permission System

This file demonstrates how to use the permission system in your Flask application.
"""

from config.app import create_app
from config.database import db
from config.user.models import User, Tenant, Role, UserRole, PREDEFINED_PERMISSIONS, ROLE_PERMISSIONS
from config.utils import require_permission, require_admin, check_permission

# Create Flask app
app = create_app()

def example_user_creation():
    """Example: Create a user with tenant and admin role."""
    with app.app_context():
        # Create user with tenant (this automatically creates admin role)
        user = User.create_with_tenant(
            username="john_admin",
            email="john@example.com",
            password="secure_password",
            tenant_name="Acme Corporation",
            first_name="John",
            last_name="Doe"
        )
        
        print(f"Created user: {user.username}")
        print(f"Tenant: {user.tenant.name}")
        print(f"Role: {user.get_current_role().name}")
        print(f"Permissions: {user.get_permissions()}")
        
        return user

def example_permission_checking():
    """Example: Check user permissions."""
    with app.app_context():
        user = User.query.filter_by(username="john_admin").first()
        
        if user:
            # Check specific permissions
            can_create_user = user.has_permission("user.create")
            can_delete_user = user.has_permission("user.delete")
            can_manage_roles = user.has_permission("role.manage")
            
            print(f"Can create user: {can_create_user}")
            print(f"Can delete user: {can_delete_user}")
            print(f"Can manage roles: {can_manage_roles}")
            
            # Get all permissions
            all_permissions = user.get_permissions()
            print(f"All permissions: {all_permissions}")

def example_role_assignment():
    """Example: Assign different roles to users."""
    with app.app_context():
        # Create a regular user
        regular_user = User(
            username="jane_user",
            email="jane@example.com",
            first_name="Jane",
            last_name="Smith",
            tenant_id=1,  # Assuming tenant ID 1 exists
            active=True
        )
        regular_user.password = "password123"
        regular_user.save()
        
        # Assign User role
        regular_user.assign_role("User")
        
        print(f"User role: {regular_user.get_current_role().name}")
        print(f"User permissions: {regular_user.get_permissions()}")
        
        # Change to Manager role
        regular_user.assign_role("Manager")
        
        print(f"New role: {regular_user.get_current_role().name}")
        print(f"New permissions: {regular_user.get_permissions()}")

def example_decorator_usage():
    """Example: Using permission decorators in views."""
    
    @require_permission("user.create")
    def create_user_view():
        """This view requires user.create permission."""
        return "User creation form"
    
    @require_admin()
    def admin_panel():
        """This view requires admin role."""
        return "Admin panel"
    
    @require_permission("role.assign")
    def assign_role_view():
        """This view requires role.assign permission."""
        return "Role assignment form"

def example_tenant_isolation():
    """Example: Tenant isolation in queries."""
    with app.app_context():
        # Get users only from specific tenant
        tenant_id = 1
        users = User.query.filter_by(tenant_id=tenant_id, active=True).all()
        
        # Get roles only from specific tenant
        roles = Role.query.filter_by(tenant_id=tenant_id, is_active=True).all()
        
        print(f"Users in tenant {tenant_id}: {len(users)}")
        print(f"Roles in tenant {tenant_id}: {len(roles)}")

def example_custom_role():
    """Example: Create a custom role with specific permissions."""
    with app.app_context():
        # Define custom role permissions
        custom_permissions = [
            "user.read",
            "user.update",
            "role.read"
        ]
        
        # Create custom role
        custom_role = Role(
            name="CustomRole",
            tenant_id=1,
            permissions=custom_permissions,
            level=2,  # Manager level
            description="Custom role with limited permissions"
        )
        custom_role.save()
        
        print(f"Created custom role: {custom_role.name}")
        print(f"Permissions: {custom_role.get_permissions()}")

if __name__ == "__main__":
    print("=== Role-Based Permission System Examples ===\n")
    
    # Run examples
    try:
        print("1. User Creation Example:")
        example_user_creation()
        print()
        
        print("2. Permission Checking Example:")
        example_permission_checking()
        print()
        
        print("3. Role Assignment Example:")
        example_role_assignment()
        print()
        
        print("4. Tenant Isolation Example:")
        example_tenant_isolation()
        print()
        
        print("5. Custom Role Example:")
        example_custom_role()
        print()
        
    except Exception as e:
        print(f"Error running examples: {e}")
        print("Make sure the database is set up and migrations are applied.") 