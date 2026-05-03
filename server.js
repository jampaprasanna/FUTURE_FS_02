const express = require("express");
const mysql = require("mysql2"); // use mysql2 (important)
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve frontend
app.use(express.static("public"));

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Prasanna@1234",
    database: "crm"
});

db.connect(err => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("MySQL Connected ✅");
});

// Get all leads
app.get("/leads", (req, res) => {
    db.query("SELECT * FROM leads", (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send("Error fetching data");
        } else {
            res.send(result);
        }
    });
});

// Add lead
app.post("/leads", (req, res) => {
    const { name, phone, email, status } = req.body;

    const sql = "INSERT INTO leads (name, phone, email, status) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, phone, email, status], (err) => {
        if (err) {
            console.log(err);
            res.status(500).send("Insert error");
        } else {
            res.send({ message: "Lead added successfully" });
        }
    });
});

// Delete lead
app.delete("/leads/:id", (req, res) => {
    db.query("DELETE FROM leads WHERE id=?", [req.params.id], (err) => {
        if (err) {
            console.log(err);
            res.status(500).send("Delete error");
        } else {
            res.send({ message: "Lead deleted" });
        }
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000 🚀");
});