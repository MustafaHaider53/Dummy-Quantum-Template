import os
import sys
import tempfile
import pytest
from _pytest import monkeypatch

from flask.globals import request_ctx

# Import your app factory and models
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from backend import create_app
from backend.extensions import db
from backend.user.models import User, Group, Tenant, Groups


@pytest.fixture(scope="session", autouse=True)
def cleanup_after_all_tests():
    """Cleanup fixture that runs after all tests."""
    yield

    # This will run after all tests complete
    print("All tests completed. Cleaning up...")

    # You can add any additional cleanup here
    import gc

    gc.collect()  # Force garbage collection


@pytest.fixture(scope="session", autouse=True)
def _standard_os_environ():
    """Set up ``os.environ`` at the start of the test session to have
    standard values. Returns a list of operations that is used by
    :func:`._reset_os_environ` after each test.
    """
    mp = monkeypatch.MonkeyPatch()
    out = (
        (os.environ, "FLASK_ENV_FILE", monkeypatch.notset),
        (os.environ, "FLASK_APP", monkeypatch.notset),
        (os.environ, "FLASK_DEBUG", monkeypatch.notset),
        (os.environ, "FLASK_RUN_FROM_CLI", monkeypatch.notset),
        (os.environ, "WERKZEUG_RUN_MAIN", monkeypatch.notset),
    )

    for _, key, value in out:
        if value is monkeypatch.notset:
            mp.delenv(key, False)
        else:
            mp.setenv(key, value)

    yield out
    mp.undo()


@pytest.fixture(autouse=True)
def _reset_os_environ(monkeypatch, _standard_os_environ):
    """Reset ``os.environ`` to the standard environ after each test,
    in case a test changed something without cleaning up.
    """
    monkeypatch._setitem.extend(_standard_os_environ)


@pytest.fixture(scope="session")
def test_db_path():
    """Create a session-scoped test database path."""
    db_fd, db_path = tempfile.mkstemp(suffix=".db")
    os.close(db_fd)  # Close the file descriptor immediately

    yield db_path

    # Clean up at the end of the test session
    try:
        if os.path.exists(db_path):
            os.unlink(db_path)
            print(f"Cleaned up session test database: {db_path}")
    except OSError as e:
        print(f"Warning: Could not delete session test database {db_path}: {e}")


@pytest.fixture(scope="function")
def app(test_db_path):
    """Create and configure a new app instance for each test."""

    app = create_app()
    from backend import celery

    app.config.update(
        {
            "TESTING": True,
            "SQLALCHEMY_DATABASE_URI": f"sqlite:///{test_db_path}",
            "SQLALCHEMY_TRACK_MODIFICATIONS": False,
            "WTF_CSRF_ENABLED": False,  # Disable CSRF for testing
            "SECRET_KEY": "test-secret-key",
            "SENDGRID_API_KEY": "test-api-key",
        }
    )
    celery.conf.task_always_eager = True
    celery.conf.task_eager_propagates = True

    # Create the database and load test data
    with app.app_context():
        db.create_all()

    yield app

    # Clean up database tables after each test
    with app.app_context():
        db.drop_all()


@pytest.fixture
def client(app):
    """A test client for the app."""
    return app.test_client()


@pytest.fixture
def runner(app):
    """A test runner for the app's Click commands."""
    return app.test_cli_runner()


@pytest.fixture
def app_ctx(app):
    """Create an application context."""
    with app.app_context():
        yield app  # Yield the app, not the context


@pytest.fixture
def req_ctx(app):
    """Create a request context."""
    with app.test_request_context():
        yield app  # Yield the app, not the context


@pytest.fixture
def db_session(app):
    """Create a database session for testing."""
    with app.app_context():
        # Use the app's database session
        session = db.session

        try:
            yield session
        finally:
            # Rollback any uncommitted changes
            session.rollback()
            # Close the session
            session.close()


# @pytest.fixture
# def sample_tenant(db_session,sample_user):
#     """Create a sample user for testing."""
#     tenant = Tenant(
#         user_id=sample_user.id,
#         first_name="Test",
#         last_name="User",
#         active=True
#     )
#
#     db_session.add(tenant)
#     db_session.commit()
#
#     # Return the user, but the session will be cleaned up by the fixture
#     return tenant


@pytest.fixture
def sample_user(db_session):
    """Create a sample user for testing."""
    user = User(
        email="haseebahmed2624@gmail.com",
        first_name="Test",
        last_name="User",
        active=True,
        phone_number="+12345678",
    )
    user.password = "testpassword123"

    db_session.add(user)
    db_session.flush()

    tenant = Tenant(
        user_id=user.id,
        name=user.id,
    )
    db_session.add(tenant)
    db_session.flush()
    group = Group(
        user_id=user.id,
        tenant_id=tenant.id,
        group=Groups.ADMIN.value,
        is_active=True,
    )

    db_session.add(group)
    db_session.commit()
    # Return the user, but the session will be cleaned up by the fixture
    return user


@pytest.fixture
def sample_tenant(db_session, sample_user):
    """Create a sample tenant for testing."""
    tenant = Tenant(user_id=sample_user.id, name="Test Tenant")

    db_session.add(tenant)
    db_session.commit()

    return tenant


@pytest.fixture
def sample_group(db_session, sample_user, sample_tenant):
    """Create a sample group for testing."""
    group = Group(
        user_id=sample_user.id,
        tenant_id=sample_tenant.id,
        group=Groups.ADMIN,
        is_active=True,
    )

    db_session.add(group)
    db_session.commit()

    return group


@pytest.fixture
def auth_headers(sample_user, sample_tenant, sample_group):
    """Create authentication headers for testing protected endpoints."""
    # This would typically create a JWT token
    # For now, we'll use a simple approach
    return {
        "Authorization": f"Bearer {sample_user.token}",
        "Content-Type": "application/json",
    }


@pytest.fixture
def test_apps(monkeypatch):
    """Add test apps to the Python path."""
    monkeypatch.syspath_prepend(os.path.join(os.path.dirname(__file__), "test_apps"))
    original_modules = set(sys.modules.keys())

    yield

    # Remove any imports cached during the test
    for key in sys.modules.keys() - original_modules:
        sys.modules.pop(key)


@pytest.fixture(autouse=True)
def cleanup_contexts():
    """Ensure Flask contexts are cleaned up after each test."""
    yield

    # Clean up any remaining contexts using public APIs
    from flask import has_app_context, has_request_context

    # If there are still active contexts, try to clean them up
    if has_request_context():
        from flask import request

        # Force cleanup of request context
        request._get_current_object().pop()

    if has_app_context():
        from flask import current_app

        # Force cleanup of app context
        current_app._get_current_object().pop()


@pytest.fixture(autouse=True)
def leak_detector():
    """Detect request context leaks."""
    yield

    # Make sure we're not leaking a request context
    leaks = []
    while request_ctx:
        leaks.append(request_ctx._get_current_object())
        request_ctx.pop()

    if leaks:
        raise AssertionError(
            f"Request context leaks detected: {len(leaks)} contexts not properly cleaned up"
        )


@pytest.fixture(autouse=True)
def mock_sendgrid_globally(mocker):
    """Globally mock SendGrid to prevent any API calls."""
    # Mock the SendGridAPIClient
    mock_sendgrid = mocker.patch("sendgrid.SendGridAPIClient.send")

    # Mock the send method to return a successful response
    mock_response = mocker.Mock()
    mock_response.status_code = 202
    mock_sendgrid.return_value = mock_response

    return mock_sendgrid


@pytest.fixture
def mock_redis(mocker):
    """Mock Redis operations."""
    mock_redis_client = mocker.patch("flask.current_app.redis")
    mock_redis_client.get.return_value = None
    mock_redis_client.setex.return_value = True
    mock_redis_client.delete.return_value = True

    return mock_redis_client


@pytest.fixture
def modules_tmp_path(tmp_path, monkeypatch):
    """A temporary directory added to sys.path."""
    rv = tmp_path / "modules_tmp"
    rv.mkdir()
    monkeypatch.syspath_prepend(os.fspath(rv))
    return rv


@pytest.fixture
def modules_tmp_path_prefix(modules_tmp_path, monkeypatch):
    """Set sys.prefix to a temporary directory."""
    monkeypatch.setattr(sys, "prefix", os.fspath(modules_tmp_path))
    return modules_tmp_path


@pytest.fixture
def site_packages(modules_tmp_path, monkeypatch):
    """Create a fake site-packages."""
    py_dir = f"python{sys.version_info.major}.{sys.version_info.minor}"
    rv = modules_tmp_path / "lib" / py_dir / "site-packages"
    rv.mkdir(parents=True)
    monkeypatch.syspath_prepend(os.fspath(rv))
    return rv


@pytest.fixture
def purge_module(request):
    """Purge a module from sys.modules."""

    def inner(name):
        request.addfinalizer(lambda: sys.modules.pop(name, None))

    return inner
