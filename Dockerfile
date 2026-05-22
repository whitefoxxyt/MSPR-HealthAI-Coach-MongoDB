FROM mongo:7-jammy

COPY init/*.js /docker-entrypoint-initdb.d/
