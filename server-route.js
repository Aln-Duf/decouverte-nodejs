const http = require("http");

// Create a local server to receive data from
const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;