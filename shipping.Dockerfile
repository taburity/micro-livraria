# Imagem base derivada do Node
FROM node

# Diretório de trabalho
WORKDIR /app

# Copia o projeto para a imagem
COPY . /app

# Instala as dependências
RUN npm install

# Inicializa o microsserviço Shipping
CMD ["node", "/app/services/shipping/index.js"]
