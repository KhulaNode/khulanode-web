FROM node:24-alpine

WORKDIR /app
COPY --chmod=644 package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
COPY --chmod=644 server.js ./

USER node
EXPOSE 3000
CMD ["node", "server.js"]
