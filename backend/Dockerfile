FROM node:20-alpine

WORKDIR /app

# Copy dependency files and install production dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy application files
COPY . .

# Expose standard Cloud Run port
EXPOSE 8080
ENV PORT=8080
ENV NODE_ENV=production

# Boot Express API Server
CMD ["node", "index.js"]
