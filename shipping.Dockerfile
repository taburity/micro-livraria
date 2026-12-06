
# Imagem base derivada do Node
FROM node

# Diretório de trabalho
WORKDIR /app

# Copiar os arquivos do projeto
COPY ./ /app

# Instalar as dependências
RUN npm install

# Inicializar o serviço Shipping
CMD ["node", "./services/shipping/index.js"]
