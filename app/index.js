const express = require("express");
const mysql = require("mysql2");
const app = express();

const connection = mysql.createConnection({
host: "db",
user: process.env.MYSQL_USER,
password: process.env.MYSQL_PASSWORD,
database: process.env.MYSQL_DATABASE
});

app.get("/health", (req, res) => {
	res.send("OK");
});

app.get("/users", (req, res) => {
	connection.query("SELECT * FROM users", (err, results) => {
		if (err) return res.status(500).send(err);
		res.json(results);
	});
});

app.listen(3000, () => {
	console.log("Server running on port 3000");
});
