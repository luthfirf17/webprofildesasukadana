# Gunakan Node.js untuk build
FROM node:18-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build aplikasi
RUN npm run build

# Gunakan Nginx untuk serve file statis
FROM nginx:alpine

# Copy build output ke Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Copy konfigurasi Nginx (opsional, untuk SPA routing)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]