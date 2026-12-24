FROM node:22-alpine
# Install
WORKDIR /app
ENV PORT=3000
COPY . .
RUN npm ci && npm run build
CMD ["node", "server.js"]
