# Beacon Remote relay for Railway. Runs as root so the Railway volume at /state is writable.
FROM node:24-bookworm-slim
WORKDIR /opt/beacon-remote
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
COPY . .
RUN mkdir -p /state/data /state/files /state/backups
EXPOSE 8080
CMD ["node", "meshcentral.js", "--configfile", "/opt/beacon-remote/beacon-prod/config.json", "--datapath", "/state/data", "--filespath", "/state/files"]
