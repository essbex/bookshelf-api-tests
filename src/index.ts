import express from 'express';
import dotenv from 'dotenv';
import { authorRouter } from './routes/authors';
import { bookRouter } from './routes/books';
import { inventoryRouter } from './routes/inventory';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString()
    });
});

// Routes

app.use('/api/v1/authors', authorRouter);
app.use('/api/v1/books', bookRouter);
app.use('/api/v1/inventory', inventoryRouter);

// 404 Handlers for Unmatched Routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not Found',
        code: 404
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Bookshelf API is running on port ${PORT}`);
});

export default app;