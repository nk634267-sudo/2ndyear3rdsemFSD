// if/Defaultparameters.js: Demonstrates ES6 default function parameters.
const greet = (name = "Guest") => `Hello, ${name}!`;

console.log(greet()); // Output: Hello, Guest!
console.log(greet("Alice")); // Output: Hello, Alice!
