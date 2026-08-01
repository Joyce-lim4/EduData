FROM node:22-alpine
WORKDIR /app
COPY ..
EXPOSE 300
CMD ["node","server.js"]
