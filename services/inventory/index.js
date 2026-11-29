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

    searchProductsByName: (call, callback) => {
        let searchName;
        if (call.request.name) {
            searchName = call.request.name.toLowerCase();
        } else {
            searchName = '';
        }

        const matchedProducts = products.filter(products => products.name.toLocaleLowerCase().includes(searchName));

        callback(null, {
            products: matchedProducts,
            student_name: "Emerson",
        })
    }
});

server.bindAsync('127.0.0.1:3002', grpc.ServerCredentials.createInsecure(), () => {
    console.log('Inventory Service running at http://127.0.0.1:3002');
    server.start();
});
