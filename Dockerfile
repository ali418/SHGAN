FROM node:20-alpine

WORKDIR /app

# Install backend dependencies (including sequelize-cli for migrations)
COPY backend/package*.json ./backend/
RUN npm --prefix backend ci

# Install frontend dependencies and build React PWA
COPY frontend/package*.json ./frontend/
RUN npm --prefix frontend ci
COPY frontend ./frontend
RUN npm --prefix frontend run build

# Copy backend application, migrations, and seeders
COPY backend ./backend

ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "backend/src/server.js"]
