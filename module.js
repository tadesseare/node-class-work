//----------------------------------------------------------------------------------------
//TODO 5 and 6 Create Multiple Routes
//---------------------------------------------------------------------------------------
// Import HTTP module
const http = require('http');

// Import FS module
const fs = require('fs');

// Create server
const server = http.createServer((req, res) => {

    // HOME PAGE
    if (req.url === '/') {

        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.end('<h1>Home Page</h1>');

    }

    // ABOUT PAGE
    else if (req.url === '/about') {

        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.end('<h1>About Page</h1>');

    }

    // CONTACT PAGE
    else if (req.url === '/contact') {

        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.end('<h1>Contact Page</h1>');

    }

    // STUDENTS PAGE
    else if (req.url === '/students') {

        // Read students.txt file
        fs.readFile('students.txt', 'utf8', (err, data) => {

            if (err) {

                res.writeHead(500, { 'Content-Type': 'text/plain' });

                res.end('Error reading file');

            } else {

                res.writeHead(200, { 'Content-Type': 'text/html' });

                res.end(`<h1>Student Names</h1>
                         <pre>${data}</pre>`);

            }

        });

    }

    // PAGE NOT FOUND
    else {

        res.writeHead(404, { 'Content-Type': 'text/html' });

        res.end('<h1>404 Page Not Found</h1>');

    }

});

// Run server
server.listen(3001, () => {

    console.log('Server running on port 3001');

});