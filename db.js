import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// ✅ Set autocommit ON for every new connection from the pool
db.on('connection', (connection) => {
  connection.query('SET autocommit = 1');
});

// ✅ Test connection
(async () => {
  try {
    const connection = await db.getConnection();
    await connection.query("SET autocommit = 1");
    const [result] = await connection.query("SELECT @@autocommit");
    console.log("✅ Database pool connected, autocommit:", result[0]['@@autocommit']);
    connection.release();
  } catch (err) {
    console.error("❌ Database pool error:", err.message);
  }
})();