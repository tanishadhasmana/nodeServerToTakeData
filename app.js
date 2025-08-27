// Stream = continuous flow of water (data).
// Chunk = small drops/pieces of water flowing one by one.
// Buffer = a bucket 🪣 that collects chunks until they form a complete message.
// Socket = the pipe that connects two sides (client ↔ server).

// make server, and import necessary files and modules
const http = require("http");
const fs = require("fs");
const user = require("./user");
const path = require("path"); //while loading the html file, it is searching for root directly, instead of what it has currently so.

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    // Serve HTML using the path module, so doesnt show err and serve that page.
    fs.readFile(path.join(__dirname,"./index.html"), (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error loading page");
      } else {
        res.setHeader("Content-Type", "text/html");
        res.end(data); // send HTML content
      }
    });
  } else if (req.url === "/submit-details" && req.method === "POST") {
    user(req, res);
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html");
    res.end("<h1>404 Page Not Found</h1>");
  }
});
const PORT = process.env.PORT ||3006;
server.listen( PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
// to run node parsingReqInNode\app.js

// to deploy we make, package.json using, npm init -y, also create .gitignore.