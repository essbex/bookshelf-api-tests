import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'bookshelf', 
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres'
});

// Log when the pool connects successfully
pool.on('connect', () => {
    console.log('Connected to PostgreSQL');
});

// Log pool errors so they don't crash the app silently
pool.on('error', (err) => {
    console.log('Unexpected PostgreSQL pool error:', err);
});

export default pool;