//============================================================
//Local Modules
//===========================================================
//-----------------------------------------------------------
//TODO 9--Create Local Module
//-----------------------------------------------------------

// Add function
function add(a, b) {
    return a + b;
}

// Subtract function
function subtract(a, b) {
    return a - b;
}

// Multiply function
function multiply(a, b) {
    return a * b;
}

// Export all functions
module.exports = {
    add,
    subtract,
    multiply
};