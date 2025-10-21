from sqlalchemy.orm import Session
from ..models.group import Groups
from ..models.user import User
from flask import g


PERMISSION_MATRIX = {
    Groups.ADMIN: [
        "invite_users",
        "create_group_role",
        "update_group_role",
        "delete_group_role",
        "preview_invoice",
        "manage_subscription",
        "setup_card",
        "create_expense",
        "update_expense",
        "delete_expense",
        "view_expense",
    ],
    Groups.PARTNER: [
        "invite_users",
        "create_group_role",
        "update_group_role",
        "delete_group_role",
        "create_expense",
        "update_expense",
        "delete_expense",
        "view_expense",
    ],
    Groups.ADVISOR: [
        "view_expense",
    ],
}


class AuthService:
    @staticmethod
    def _get_current_user(session):
        user = session.query(User).filter(User.id == g.user_id).first()
        return user.id, user.tenants[0].id

    # @staticmethod
    # def init_permissions(session: Session):
    #     permissions = [("invite_users")]

    #     # Role-to-permission mappings
    #     role_permissions = {
    #         Groups.ADMIN.value: ["invite_users"],
    #         Groups.PARTNER.value: ["invite_users"],
    #     }

    #     for name in permissions:
    #         if not session.query(Permission).filter_by(name=name).first():
    #             session.add(Permission(name=name))

    #     session.flush()

    #     for role, perm_names in role_permissions.items():
    #         for perm_name in perm_names:
    #             perm = session.query(Permission).filter_by(name=perm_name).first()
    #             if (
    #                 perm
    #                 and not session.query(RolePermission)
    #                 .filter_by(role=role, permission_id=perm.id)
    #                 .first()
    #             ):
    #                 session.add(RolePermission(role=role, permission_id=perm.id))

    #     session.commit()

    @staticmethod
    def has_permission(permission_name: str, session: Session) -> bool:
        return bool(permission_name in PERMISSION_MATRIX[g.group.group])
        # user_id, tenant_id = AuthService._get_current_user(session)

        # groups = (
        #     session.query(Group)
        #     .filter(
        #         Group.user_id == user_id,
        #         Group.tenant_id == tenant_id,
        #         Group.is_active == True,  # noqa
        #     )
        #     .all()
        # )
        # for group in groups:
        #     exists = (
        #         session.query(RolePermission)
        #         .join(Permission)
        #         .filter(
        #             RolePermission.role == group.group.value,
        #             Permission.name == permission_name,
        #         )
        #         .first()
        #     )
        #     if exists:
        #         return True
        # return False
