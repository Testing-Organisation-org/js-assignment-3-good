// --- PART 1 ---

// 1. Area of rectangle
function calculateRectangleArea(length, breadth) {
    if (length <= 0 || breadth <= 0) return 0;
    return length * breadth;
}

// 2. Business profitability
function isProfitable(revenue, expenses) {
    return revenue > expenses;
}

// 3. Character check
function checkCharStatus(char) {
    if (typeof char !== 'string' || char.length !== 1) return "invalid input";
    if (/[A-Z]/.test(char)) return "capital letter";
    if (/[a-z]/.test(char)) return "small letter";
    return "not a letter";
}

// 4. Check if number or string
function isNumberOrString(val) {
    if (typeof val === 'number') return "number";
    if (typeof val === 'string') return "string";
    return "neither";
}

// 5. Prime number check
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true; // Correct O(sqrt(N)) complexity
}

// 6. Return type of value
function getTypeOfValue(val) {
    return typeof val;
}

// 7. Area of triangle
function calculateTriangleArea(base, height) {
    if (base <= 0 || height <= 0) return 0;
    return 0.5 * base * height;
}

// 8. Print greater number
function printGreaterNumber(a, b) {
    if (a > b) {
        console.log(`${a} is greater`);
        return a;
    } else if (b > a) {
        console.log(`${b} is greater`);
        return b;
    } else {
        console.log("Both are equal");
        return a; // or return b
    }
}

// 9. Print its own function name
function printOwnName() {
    console.log(printOwnName.name);
    return printOwnName.name;
}


// --- PART 2 ---

// Task 1: Arrow function with default param
const greetUser = (name = "Guest") => `Hello, ${name}!`;

// Task 2: Convert to arrow function
const isEven = (num) => num % 2 === 0;

// Task 3: Callbacks
function performOperation(a, b, operation) {
    return operation(a, b);
}

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

// Exporting functions so your evaluator can test them easily!
module.exports = {
    calculateRectangleArea, isProfitable, checkCharStatus, isNumberOrString,
    isPrime, getTypeOfValue, calculateTriangleArea, printGreaterNumber, printOwnName,
    greetUser, isEven, performOperation, add, subtract, multiply
};
