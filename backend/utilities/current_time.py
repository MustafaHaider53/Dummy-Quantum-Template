import datetime as dt


def current_utc_time():
    return dt.datetime.now(dt.timezone.utc)
