"""added_tenant_relationship

Revision ID: d2b2145e84ac
Revises: 96cb78742ed8
Create Date: 2025-10-05 19:36:24.077257
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.sql import text

# revision identifiers
revision = 'd2b2145e84ac'
down_revision = '96cb78742ed8'
branch_labels = None
depends_on = None


def upgrade():
    connection = op.get_bind()

    # Get or create a default tenant
    result = connection.execute(text("SELECT id FROM tenants ORDER BY created_at ASC LIMIT 1;"))
    first_tenant = result.scalar()
    if not first_tenant:
        connection.execute(
            text("INSERT INTO tenants (id, name, created_at, updated_at) "
                 "VALUES ('default_tenant_id', 'Default Tenant', NOW(), NOW())")
        )
        first_tenant = 'default_tenant_id'

    # Modify properties table
    with op.batch_alter_table('properties', schema=None) as batch_op:
        batch_op.add_column(sa.Column('tenant_id', sa.String(length=255), nullable=True))
        batch_op.add_column(sa.Column('user_id', sa.String(length=255), nullable=True))
        # Drop old owner_id FK if it exists
        # try:
        #     batch_op.drop_constraint('fk_properties_owner_id_users', type_='foreignkey')
        # except Exception:
        #     pass
        # batch_op.drop_column('owner_id')

    # Set default tenant_id for existing rows
    connection.execute(
        text(f"UPDATE properties SET tenant_id = '{first_tenant}' WHERE tenant_id IS NULL;")
    )

    # Add explicit FKs
    with op.batch_alter_table('properties', schema=None) as batch_op:
        batch_op.alter_column('tenant_id', nullable=False)
        batch_op.create_foreign_key(
            'fk_properties_tenant_id_tenants',
            'tenants',
            ['tenant_id'],
            ['id']
        )
        batch_op.create_foreign_key(
            'fk_properties_user_id_users',
            'users',
            ['user_id'],
            ['id']
        )


def downgrade():
    connection = op.get_bind()

    # Helper: safely drop constraint if it exists
    def safe_drop_constraint(table_name, constraint_name):
        exists = connection.execute(
            text(f"""
                SELECT 1 FROM information_schema.table_constraints
                WHERE table_name = '{table_name}'
                AND constraint_name = '{constraint_name}'
            """)
        ).scalar()
        if exists:
            with op.batch_alter_table(table_name, schema=None) as batch_op:
                batch_op.drop_constraint(constraint_name, type_='foreignkey')

    # Drop FKs safely
    safe_drop_constraint('properties', 'fk_properties_user_id_users')
    safe_drop_constraint('properties', 'fk_properties_tenant_id_tenants')

    # Revert column changes
    with op.batch_alter_table('properties', schema=None) as batch_op:
        batch_op.add_column(sa.Column('owner_id', sa.VARCHAR(length=255), nullable=True))
        # batch_op.create_foreign_key(
        #     'fk_properties_owner_id_users',
        #     'users',
        #     ['owner_id'],
        #     ['id']
        # )
        batch_op.drop_column('user_id')
        batch_op.drop_column('tenant_id')
