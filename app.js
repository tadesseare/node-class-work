//===========================================================================
//PART 2. CORE MODULES
//============================================================================

//---------------------------------------------------------------------------
//TODO 4 create simple http server
//---------------------------------------------------------------------------

// Import HTTP module
const http = require('http');

// Create server
const server = http.createServer((req, res) => {

    // Response header
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    // Response message
    res.end('Welcome to Node.js Server');

});

// Run server on port 3000
server.listen(3000, () => {
    console.log('Server is running on port 3000');
});

