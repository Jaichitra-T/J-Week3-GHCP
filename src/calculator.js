#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 * 
 * Supported Operations:
 * - Addition (+)
 * - Subtraction (-)
 * - Multiplication (*)
 * - Division (/)
 */

// Addition: adds two numbers
function add(a, b) {
  return a + b;
}

// Subtraction: subtracts second number from first
function subtract(a, b) {
  return a - b;
}

// Multiplication: multiplies two numbers
function multiply(a, b) {
  return a * b;
}

// Division: divides first number by second
// Throws error if dividing by zero
function divide(a, b) {
  if (b === 0) {
    throw new Error("Error: Division by zero is not allowed");
  }
  return a / b;
}

// Main calculator function
function calculate(num1, operation, num2) {
  const a = parseFloat(num1);
  const b = parseFloat(num2);

  if (isNaN(a) || isNaN(b)) {
    console.error("Error: Please provide valid numbers");
    process.exit(1);
  }

  let result;

  switch (operation) {
    case "+":
    case "add":
      result = add(a, b);
      break;
    case "-":
    case "subtract":
      result = subtract(a, b);
      break;
    case "*":
    case "multiply":
      result = multiply(a, b);
      break;
    case "/":
    case "divide":
      result = divide(a, b);
      break;
    default:
      console.error(`Error: Unknown operation '${operation}'`);
      console.error("Supported operations: +, -, *, /");
      process.exit(1);
  }

  return result;
}

// Handle CLI arguments
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length !== 3) {
    console.error("Usage: node calculator.js <number1> <operation> <number2>");
    console.error("Operations: + (add), - (subtract), * (multiply), / (divide)");
    console.error("Example: node calculator.js 10 + 5");
    process.exit(1);
  }

  try {
    const result = calculate(args[0], args[1], args[2]);
    console.log(`${args[0]} ${args[1]} ${args[2]} = ${result}`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

// Export functions for testing
module.exports = {
  add,
  subtract,
  multiply,
  divide,
  calculate
};
