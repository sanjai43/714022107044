const express = require("express");
const Log = require("./logger");
const app = express();
app.use(express.json());
app.use(async (req, res, next) => {
  await Log("backend", "info", "middleware", `Request: ${req.method} ${req.url}`);
  next();
});
app.get("/", async (req, res) => {
  await Log("backend", "debug", "controller", "Hello route accessed");
  res.send("Hello from Sri Shakthi ");
});
app.get("/error", async (req, res) => {
  await Log("backend", "error", "handler", "Simulated error occurred");
  res.status(500).send("Error found ");
});
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
