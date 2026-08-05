const express = require("express");

const cors = require("cors");

const app = express();
app.use(cors())
const PORT = 3000;

app.get("/api/message", (req, res) => {
  res.send("Server is running!");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});