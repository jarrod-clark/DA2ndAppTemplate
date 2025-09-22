FROM node:21
WORKDIR /app
RUN apt-get update && apt-get install -y postgresql-client
COPY package*.json ./
RUN npm install
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["sh", "-c", "echo \"DATABASE_URL is $DATABASE_URL\" && npx prisma migrate deploy --schema=/app/prisma/schema.prisma && node dist/main.js || echo 'Error: $?'"]
