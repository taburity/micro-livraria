const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const products = require('./products.json');

const packageDefinition = protoLoader.loadSync('proto/inventory.proto', {
    keepCase: true,
    longs: String,
    enums: String,
    arrays: true,
});

const inventoryProto = grpc.loadPackageDefinition(packageDefinition);

const server = new grpc.Server();

// implementa os métodos do InventoryService
server.addService(inventoryProto.InventoryService.service, {
    searchAllProducts: (_, callback) => {
        callback(null, {
            products: products,
        });
    },

    // Pesquisa produtos pelo nome, ignorando maiúsculas e minúsculas.
    searchProductByName: (call, callback) => {
        const nomePesquisado = call.request.name.toLowerCase();

        const produtoEncontrado = products.find((produto) => {
            return produto.name.toLowerCase() === nomePesquisado;
        });

        if (produtoEncontrado) {
            callback(null, {
                products: [{
                    ...produtoEncontrado,
                    student_name: 'KATHELEEN'
                }]
            });
        } else {
            callback(null, {
                products: []
            });
        }
    }
});

server.bindAsync('127.0.0.1:3002', grpc.ServerCredentials.createInsecure(), () => {
    console.log('Inventory Service running at http://127.0.0.1:3002');
    server.start();
});
