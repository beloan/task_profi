FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* nest-cli.json tsconfig*.json ./
COPY apps ./apps
COPY libs ./libs
RUN npm install
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package.json ./
ENV NODE_ENV=production
CMD ["node", "dist/apps/telegram-notifier/main.js"]
