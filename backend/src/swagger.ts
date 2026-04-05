import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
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
    components: {
      schemas: {
        Product: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            description: { type: 'string' },
            basePrice: { type: 'number' },
            categoryId: { type: 'string' },
            image: { type: 'string' },
            isRawMaterial: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' },
          }
        },
        Category: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
          }
        },
        Branch: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            whatsapp_number: { type: 'string' },
            address: { type: 'string' },
            city: { type: 'string' },
            is_active: { type: 'boolean' },
          }
        },
        Order: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            branchId: { type: 'string' },
            customerName: { type: 'string' },
            customerPhone: { type: 'string' },
            totalAmount: { type: 'number' },
            orderSource: { type: 'string', enum: ['WEBSITE', 'ADMIN_PANEL'] },
            status: { type: 'string', enum: ['PENDING', 'COMPLETED', 'CANCELLED'] },
            createdAt: { type: 'string', format: 'date-time' },
          }
        },
        InstagramPost: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              postUrl: { type: 'string' },
              imagePreview: { type: 'string' },
              isVisible: { type: 'boolean' },
              orderRank: { type: 'integer' },
            }
        },
        Inquiry: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              name: { type: 'string' },
              phone: { type: 'string' },
              city: { type: 'string' },
              investment: { type: 'string' },
              message: { type: 'string' },
              type: { type: 'string', enum: ['CONTACT', 'FRANCHISE'] },
              createdAt: { type: 'string', format: 'date-time' },
            }
        },
        Inventory: {
            type: 'object',
            properties: {
              branchId: { type: 'string' },
              productId: { type: 'string' },
              stockQty: { type: 'integer' },
              isInStock: { type: 'boolean' },
              branchPrice: { type: 'number' },
            }
        }
      }
    }
  },
  apis: ['./src/routes/*.ts'], // Path to the API docs
};

export const swaggerSpec = swaggerJsdoc(options);
