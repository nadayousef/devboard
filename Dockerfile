FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY . /usr/share/nginx/html/
RUN rm /usr/share/nginx/html/index.nginx-debian.html 2>/dev/null ||true
EXPOSE 80
CMD ["nginx","-g","daemon off;"]