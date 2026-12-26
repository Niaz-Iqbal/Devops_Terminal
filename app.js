const express = require('express');
const client = require('prom-client');

const app = express();

app.use(express.json());

// Prometheus Metrics
const register = new client.Registry();

client.collectDefaultMetrics({ register });

// Health Check
app.get('/health', (req, res) => {
    res.json({
        status: 'running',
        message: 'Inventory API is healthy'
    });
});

// Stock API
app.post('/stock', (req, res) => {
    const { quantity, sold } = req.body;

    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 ||
        sold < 0 ||
        sold > quantity
    ) {
        return res.status(400).json({
            error: 'Invalid stock input'
        });
    }

    res.json({
        quantity,
        sold,
        remainingStock: quantity - sold
    });
});

// Prometheus Metrics Endpoint
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
});

module.exports = app;