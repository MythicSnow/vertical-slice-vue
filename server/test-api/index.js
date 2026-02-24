const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;

// Enable CORS for all routes
app.use(
  cors({
    origin: "http://localhost:5173", // Vue dev server
    credentials: true, // Allow cookies/auth headers
  }),
);

// Dummy data
const dummyData = [
  { id: 1, name: "Alice", role: "admin" },
  { id: 2, name: "Bob", role: "user" },
  { id: 3, name: "Charlie", role: "guest" },
];

// REST endpoint: GET /api/dummy
app.get("/api/dummy", (req, res) => {
  res.json(dummyData);
});

app.listen(port, () => {
  console.log(`Test API server running at http://localhost:${port}`);
});
