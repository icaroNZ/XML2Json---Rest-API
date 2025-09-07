
FROM node:24-alpine3.21

WORKDIR /app

COPY package*.json ./

ARG NODE_ENV=production
ENV NODE_ENV=$NODE_ENV
RUN if [ "$NODE_ENV" = "production" ]; then npm ci --only=production; else npm install; fi

COPY src/ ./src/

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodeuser -u 1001 -s /bin/sh -h /home/nodeuser

RUN chown -R nodeuser:nodejs /app
USER nodeuser

ENV HOME=/home/nodeuser

EXPOSE 3000 9229

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })"

CMD if [ "$NODE_ENV" = "development" ]; then node --inspect=0.0.0.0:9229 src/server.js; else npm start; fi