# Imagen de la ayuda: el sitio ya compilado (dist/) servido por nginx en el puerto 8080 de Cloud Run.
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY dist /usr/share/nginx/html
EXPOSE 8080
