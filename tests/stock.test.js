
const request = require('supertest');
const app = require('../app');

describe('Inventory API Tests', () => {

    // Valid stock calculation
    test('should calculate remaining stock correctly', async () => {
        const response = await request(app)
            .post('/stock')
            .send({ quantity: 100, sold: 30 });

        expect(response.status).toBe(200);
        expect(response.body.remainingStock).toBe(70);
    });

    // Invalid stock calculation
    test('should return 400 when sold exceeds quantity', async () => {
        const response = await request(app)
            .post('/stock')
            .send({ quantity: 50, sold: 70 });

        expect(response.status).toBe(400);
    });

});
