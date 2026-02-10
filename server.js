// Bring in the Express library
const express = require("express");

// Create the Express app
const app = express();

// Choose a port number
const PORT = 3000;

// Tell Express to use the "public" folder for the website files
app.use(express.static("public"));

// Start the server
app.listen(PORT, () => {
  console.log("Hector Nectar is flying at http://localhost:3000");
});
