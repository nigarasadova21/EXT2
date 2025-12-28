const express = require("express");
const fs = require("fs"); 
const app = express();


app.get("/employees", (req, res) => {
  fs.readFile("employees.json", "utf8", (err, data) => {
    if (err) {
      res.status(500).send("Faylı oxumaqda problem var");
      return;
    }
    const employees = JSON.parse(data);
    res.json(employees);
  });
});


app.listen(3000, () => {
  console.log("Server 3000 portunda iSleyir");
});
