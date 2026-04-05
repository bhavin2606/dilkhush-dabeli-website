import swaggerJsdoc from 'swagger-jsdoc';
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Food Order API',
            version: '1.0.0',
            description: 'API documentation for the Food Order application',
        },
        servers: [
            {
                url: 'http://localhost:5000',
                description: 'Development server',
            },
        ],
    },
    apis: ['./src/routes/*.ts'], // Path to the API docs
};
export const swaggerSpec = swaggerJsdoc(options);
//# sourceMappingURL=swagger.js.map