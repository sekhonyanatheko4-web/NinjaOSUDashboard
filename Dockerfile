# Stage 1: Build the React frontend
FROM node:16-alpine AS builder
WORKDIR /app

# Copy all files and install dependencies
COPY . .
RUN npm install

# Build the React app
RUN npm run build

# Stage 2: Production server
FROM node:16-alpine
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./
# Install only production dependencies
RUN npm install --omit=dev

# Copy server-side files
COPY server.js ./
COPY scanner.js ./
COPY alerts.json ./

# Copy the built frontend from the builder stage
COPY --from=builder /app/dist ./dist

# Expose the port the server runs on
EXPOSE 8000

# Set the node environment to production
ENV NODE_ENV=production

# Command to run the application
CMD ["node", "server.js"]
