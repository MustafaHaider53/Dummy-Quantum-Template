# ================================== BUILDER ===================================
ARG INSTALL_PYTHON_VERSION=${INSTALL_PYTHON_VERSION:-PYTHON_VERSION_NOT_SET}

FROM python:${INSTALL_PYTHON_VERSION}-slim-bullseye AS builder

WORKDIR /backend

# See https://github.com/moby/moby/issues/37965
RUN true
COPY requirements.txt requirements.txt
RUN ls -a && pip install --no-cache -r requirements.txt

COPY . .
COPY .env .env

# ================================= PRODUCTION =================================
FROM python:${INSTALL_PYTHON_VERSION}-slim-bullseye AS production

WORKDIR /backend

RUN useradd -m sid
RUN chown -R sid:sid /backend
USER sid
ENV PATH="/home/sid/.local/bin:${PATH}"

COPY requirements.txt requirements.txt
RUN pip install --no-cache --user -r requirements.txt

COPY devops/supervisord.conf /etc/supervisor/supervisord.conf
COPY devops/supervisord_programs /etc/supervisor/conf.d

COPY . .

EXPOSE 5000
ENTRYPOINT ["/bin/bash", "devops/shell_scripts/supervisord_entrypoint.sh"]
CMD ["-c", "/etc/supervisor/supervisord.conf"]


# ================================= DEVELOPMENT ================================
FROM builder AS development
EXPOSE 2992
EXPOSE 5000
CMD [ "flask", "run","--host=0.0.0.0","--port=5000" ]


# ================================= CELERY =================================
FROM python:${INSTALL_PYTHON_VERSION}-slim-bullseye AS celery

WORKDIR /backend

RUN useradd -m sid
RUN chown -R sid:sid /backend
USER sid
ENV PATH="/home/sid/.local/bin:${PATH}"

COPY requirements.txt requirements.txt
RUN pip install --no-cache --user -r requirements.txt

COPY devops/supervisord.conf /etc/supervisor/supervisord.conf
COPY devops/supervisord_programs /etc/supervisor/conf.d

COPY . .

ENTRYPOINT ["/bin/bash", "devops/shell_scripts/supervisord_entrypoint.sh"]
CMD ["celery","-A","autoapp.celery_app","worker","--loglevel=info"]
