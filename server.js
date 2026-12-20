require("dotenv").config();
const path = require("path");
const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "portfolio",
  waitForConnections: true,
  connectionLimit: 5,
});

app.get("/api/projects", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, summary, description FROM projects ORDER BY sort_order, id"
    );
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Could not load projects." });
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Enter your name, email and message." });
  }
  try {
    await pool.query(
      "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
      [String(name).slice(0, 120), String(email).slice(0, 160), String(message).slice(0, 2000)]
    );
    res.json({ ok: true });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Could not save your message. Try again." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Portfolio running on http://localhost:" + port));
