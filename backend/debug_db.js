const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function checkDB() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: 'ISMAIL_PROJECT-ALUMNI'
    });

    try {
        const [alumni] = await connection.query('SELECT name, email, university FROM alumni');
        console.log('Alumni found:', alumni.length);
        console.log(JSON.stringify(alumni, null, 2));
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await connection.end();
    }
}

checkDB();
