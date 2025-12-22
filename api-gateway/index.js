const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const {createProxyMiddleware} = require('http-proxy-middleware');

const app = express();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Service Targets
const USER_SERVICE = 'http://localhost:3001';
const PRODUCT_SERVICE = 'http://localhost:3002';

app.get('/health', (req, res) => {
    res.json({
        service: 'API Gateway',
        status: 'API Gateway is running',
        route: {
            "/users": USER_SERVICE,
            "/products": PRODUCT_SERVICE
        },
        timestamp: new Date().toISOString()
    });
});

// Proxy Routes
app.use('/users', createProxyMiddleware({
    target: USER_SERVICE,
        changeOrigin: true,
        pathRewrite: { '^/users': '' }
}));

app.use('/products', createProxyMiddleware({
    target: PRODUCT_SERVICE,
        changeOrigin: true,
        pathRewrite: { '^/products': '' }
}));

// Middleware to Handle Unknown Routes
app.use((req, res, next) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});