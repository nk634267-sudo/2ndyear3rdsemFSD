// dist/assessment2.js: HTTP server integrating fs and path utilities for file storage.
const http = require('http');
const fs = require('fs');
const path = require('path');

// Folder to store text files
const folder = path.join(__dirname, 'files');

// Create files folder if it does not exist
if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder);
    console.log("files folder created");
}

// Create HTTP server
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end("Node.js File Server is running!");
});

// Start server on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
