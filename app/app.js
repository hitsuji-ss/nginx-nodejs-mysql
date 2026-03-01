const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

const connection = mysql.createConnection({
  host: process.env.MYSQL_HOST || "db",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE || "test"
});

app.get("/health", (req, res) => {
  res.send("OK");
});

app.post("/register", (req, res) => {
  const { name, email } = req.body;
  console.log("Received:", req.body);

  connection.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).send("DB error");
      }
      res.redirect("/");
    }
  );
});

app.get("/users", (req, res) => {
    connection.query("SELECT name, email, created_at FROM users ORDER BY created_at DESC",
    (err, results) => {
        if (err) return res.status(500).send(err);

        let html = `<h1>Registered Users</h1><table border="1" cellpadding="5" cellspacing="0"><tr><th>Name</th><th>Email</th><th>Registered At</th></tr>`;
        results.forEach(user => {
            html += `<tr>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>${user.created_at.toISOString().replace('T', ' ').substring(0, 19)}</td>
                     </tr>`;
        });
        html += `</table><hr><a href="/">Back</a>`;
        res.send(html);
    });
});

module.exports = app;
