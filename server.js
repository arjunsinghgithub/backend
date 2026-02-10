const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/response", (req, res) => {
  const { answer } = req.body;

  const time = new Date().toISOString();
  const log = `${time} - ${answer}\n`;

  // Save to file
  fs.appendFileSync("responses.txt", log);

  // LIVE view (logs)
  console.log("New response:", log);

  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Backend running on port", PORT);
});
