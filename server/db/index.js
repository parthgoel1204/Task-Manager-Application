const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DB_URL,
    ssl: process.env.DB_URL && process.env.DB_URL.includes('neon.tech') ? { rejectUnauthorized: false } : false,
    connectionTimeoutMillis: 30_000,
    maxRetries: 3,
});

pool.on('error', (err, client) => {
    console.error('Unexpected error on idle client', err);
    process.exit(-1);
});

module.exports = pool;
