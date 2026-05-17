const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function runSQL() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        multipleStatements: true
    });

    console.log('Connected to MySQL.');

    const sqlPath = path.join(__dirname, 'db_schema.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    try {
        console.log('Executing SQL script...');
        await connection.query(sql);
        console.log('Database updated and seeded successfully!');
    } catch (error) {
        console.error('Error executing SQL:', error);
    } finally {
        await connection.end();
    }
}

runSQL();
