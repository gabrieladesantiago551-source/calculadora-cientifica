# Etapa única: servidor Nginx ligero
FROM nginx:alpine

# Copia los archivos estáticos al directorio público de nginx
COPY index.html /usr/share/nginx/html/index.html
COPY style.css  /usr/share/nginx/html/style.css
COPY script.js  /usr/share/nginx/html/script.js

# Expone el puerto 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
