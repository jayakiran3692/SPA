const express = require("express");
const path = require("path");

const app = express();

// -------------------------------------------------
// FEATURE 1: Random port allocation
// -------------------------------------------------
// If BAS or the environment provides PORT, use it.
// Otherwise, 0 tells the OS: "give me any free port".
const PORT = process.env.PORT || 0;

// -------------------------------------------------
// FEATURE 2: Serve HTML index file
// -------------------------------------------------
// Serve static files from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// (Optional) Explicit route for "/"
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
const server = app.listen(PORT, () => {
  const actualPort = server.address().port;
  console.log(`🚀 Server is running on port ${actualPort}`);
  console.log(`Open http://localhost:${actualPort} in your browser`);
});
