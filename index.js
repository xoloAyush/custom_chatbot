import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Custom ChatBot is running 🤖");
});

app.post("/chat", async (req, res) => {
  const { message } = req.body;
  res.json({ reply: "Bot received: " + message });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

