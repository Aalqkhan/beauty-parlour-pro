const mysql = require('mysql2/promise');
require('dotenv').config();

async function check() {
    const db = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD || process.env.DB_PASS,
        database: process.env.DB_NAME
    });

    const [appts] = await db.query('SELECT * FROM appointments');
    const [msgs] = await db.query('SELECT * FROM contact_messages');

    console.log('Appointments:', appts.length);
    console.log('Messages:', msgs.length);
    process.exit();
}

check().catch(console.error);
