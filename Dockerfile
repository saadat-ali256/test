FROM node:22
WORKDIR  /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 5050
CMD ["node" ,"server.js"]