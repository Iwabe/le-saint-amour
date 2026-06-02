# Utilise l'image Nginx légère officielle sous Alpine Linux
FROM nginx:alpine

# Copie l'intégralité du site statique dans le répertoire par défaut de Nginx
COPY . /usr/share/nginx/html

# Expose le port 80 pour l'accès web
EXPOSE 80
