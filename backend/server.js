const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const FILE = "./data.json";

// GET students
app.get("/students", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  res.json(data);
});

// UPDATE student
app.put("/students/:id", (req, res) => {
  let data = JSON.parse(fs.readFileSync(FILE));

  const id = parseInt(req.params.id);
  const updated = req.body;

  data = data.map((s) => (s.id === id ? updated : s));

  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
  res.json(updated);
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});