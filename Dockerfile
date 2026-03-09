FROM node:20-alpine

WORKDIR /my-portfolio

COPY package.json package-lock.json ./

RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]