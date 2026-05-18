const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "studentdb",
  port: 3307
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed");
  } else {
    console.log("MySQL Connected");
  }
});

app.get("/students", (req, res) => {

  const sql = "SELECT * FROM students";

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      res.send("Error");
    } else {
      res.send(result);
    }

  });

});
app.delete("/students/:id", (req, res) => {

  const id = req.params.id;

  const sql = "DELETE FROM students WHERE id = ?";

  db.query(sql, [id], (err, result) => {

    if (err) {
      console.log(err);
      res.send("Delete Failed");
    } else {
      res.send("Student Deleted");
    }

  });

});
app.put("/students/:id", (req, res) => {

  const id = req.params.id;

  const { name, email, course } = req.body;

  const sql =
    "UPDATE students SET name=?, email=?, course=? WHERE id=?";

  db.query(sql,
    [name, email, course, id],
    (err, result) => {

      if (err) {
        console.log(err);
        res.send("Update Failed");
      } else {
        res.send("Student Updated");
      }

    });

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
app.post("/students", (req, res) => {

  const { name, email, course } = req.body;

  const sql =
    "INSERT INTO students (name, email, course) VALUES (?, ?, ?)";

  db.query(sql, [name, email, course], (err, result) => {

    if (err) {
      console.log(err);
      res.send("Error");
    } else {
      res.send("Student Added Successfully");
    }

  });

});