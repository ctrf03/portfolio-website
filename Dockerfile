# Build the React application with Node.js and Vite.
FROM node:22-alpine AS build

WORKDIR /app

# Copy dependency manifests first so Docker can reuse this layer when
# application source files change.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# Serve only the generated production files with Nginx.
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
