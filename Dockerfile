# Build the static site, then serve dist/ from unprivileged nginx (port 8080).
# The kimori cluster runs it: projects/kownip-site in github.com/LittleRandom/kimori.
# Pinned: Astro 7 needs Node >= 22.23.4 (package.json engines).
FROM node:22.23.5-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
