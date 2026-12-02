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

// Implementa os métodos do InventoryService.
server.addService(inventoryProto.InventoryService.service, {
    searchAllProducts: (_, callback) => {
        callback(null, {
            products: products.map((product) => ({
                ...product,
                student_name: 'Samyle',
            })),
        });
    },

    searchProductByName: (call, callback) => {
        const searchedName = (call.request.name || '').trim().toLowerCase();
        const foundProducts = products
            .filter((product) => product.name.toLowerCase() === searchedName)
            .map((product) => ({
                ...product,
                student_name: 'Samyle',
            }));

        callback(null, { products: foundProducts });
    },
});

server.bindAsync('127.0.0.1:3002', grpc.ServerCredentials.createInsecure(), () => {
    console.log('Inventory Service running at http://127.0.0.1:3002');
    server.start();
});
