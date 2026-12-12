FROM node:22-alpine3.24

# Buat direktori kerja aplikasi
WORKDIR /app

# Salin manifest dependensi terlebih dahulu untuk optimasi layer cache
COPY package*.json ./

# Install dependensi produksi jika ada
RUN npm ci --omit=dev 2>/dev/null || npm install --omit=dev

# Salin source code aplikasi
COPY src ./src

# Gunakan user non-root bawaan image node
USER node

# Ekspos port aplikasi
EXPOSE 3000

ENV NODE_ENV=production
ENV PORT=3000

CMD ["node", "src/server.js"]
