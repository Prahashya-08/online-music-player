const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Server is working");
});

app.get("/songs", (req, res) => {
  try {
    const files = fs.readdirSync("./songs");
    console.log("FILES:", files);
    res.json(files);
  } catch (err) {
    console.log("ERROR:", err);
    res.send("Error reading songs");
  }
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});