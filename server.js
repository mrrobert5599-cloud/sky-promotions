// server.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.static(__dirname)); // serve HTML
app.use(express.json());

// Save user input
app.post("/save", (req, res) => {
  const userData = req.body;

  // Read existing data
  let data = [];
  if (fs.existsSync("data.json")) {
    data = JSON.parse(fs.readFileSync("data.json"));
  }

  // Add new data
  data.push({
    email: userData.email,
    password: userData.password,
    time: new Date().toISOString(),
  });

  // Write back to file
  fs.writeFileSync("data.json", JSON.stringify(data, null, 2));
  res.send({ success: true, message: "Data saved successfully!" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
