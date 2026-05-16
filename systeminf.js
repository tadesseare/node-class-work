//==============================================================
//TODO 7 and 8--Path and OD Modules
//=============================================================

// Import PATH module
const path = require('path');

// Import OS module
const os = require('os');


// ---------------- PATH MODULE ----------------

console.log('----- PATH MODULE -----');

// Current filename
console.log('Filename:', __filename);

// Current directory
console.log('Directory:', __dirname);

// File extension
console.log('Extension:', path.extname(__filename));


// ---------------- OS MODULE ----------------

console.log('\n----- OS MODULE -----');

// OS platform
console.log('Platform:', os.platform());

// CPU architecture
console.log('CPU Architecture:', os.arch());

// Hostname
console.log('Hostname:', os.hostname());

// Free memory
console.log('Free Memory:', os.freemem());