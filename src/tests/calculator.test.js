const { add, subtract, multiply, divide, calculate } = require("../calculator");

describe("Calculator Functions", () => {
  describe("Addition", () => {
    test("should add two positive numbers", () => {
      expect(add(2, 3)).toBe(5);
    });

    test("should add positive and negative numbers", () => {
      expect(add(10, -5)).toBe(5);
    });

    test("should add two negative numbers", () => {
      expect(add(-5, -3)).toBe(-8);
    });

    test("should add zero to a number", () => {
      expect(add(10, 0)).toBe(10);
    });

    test("should handle decimal numbers", () => {
      expect(add(1.5, 2.5)).toBe(4);
    });
  });

  describe("Subtraction", () => {
    test("should subtract two positive numbers", () => {
      expect(subtract(10, 4)).toBe(6);
    });

    test("should subtract positive from negative", () => {
      expect(subtract(-5, 3)).toBe(-8);
    });

    test("should subtract negative from positive", () => {
      expect(subtract(10, -5)).toBe(15);
    });

    test("should subtract two negative numbers", () => {
      expect(subtract(-10, -3)).toBe(-7);
    });

    test("should subtract zero from a number", () => {
      expect(subtract(10, 0)).toBe(10);
    });

    test("should handle decimal numbers", () => {
      expect(subtract(5.5, 2.3)).toBeCloseTo(3.2);
    });
  });

  describe("Multiplication", () => {
    test("should multiply two positive numbers", () => {
      expect(multiply(45, 2)).toBe(90);
    });

    test("should multiply positive by negative", () => {
      expect(multiply(5, -3)).toBe(-15);
    });

    test("should multiply two negative numbers", () => {
      expect(multiply(-4, -5)).toBe(20);
    });

    test("should multiply by zero", () => {
      expect(multiply(10, 0)).toBe(0);
    });

    test("should multiply by one", () => {
      expect(multiply(10, 1)).toBe(10);
    });

    test("should handle decimal numbers", () => {
      expect(multiply(2.5, 4)).toBe(10);
    });
  });

  describe("Division", () => {
    test("should divide two positive numbers", () => {
      expect(divide(20, 5)).toBe(4);
    });

    test("should divide positive by negative", () => {
      expect(divide(10, -2)).toBe(-5);
    });

    test("should divide negative by negative", () => {
      expect(divide(-20, -4)).toBe(5);
    });

    test("should divide by one", () => {
      expect(divide(10, 1)).toBe(10);
    });

    test("should divide zero by a number", () => {
      expect(divide(0, 5)).toBe(0);
    });

    test("should handle decimal numbers", () => {
      expect(divide(10, 2.5)).toBe(4);
    });

    test("should throw error when dividing by zero", () => {
      expect(() => divide(10, 0)).toThrow("Division by zero is not allowed");
    });
  });

  describe("Calculate Function", () => {
    test("should calculate addition with + operator", () => {
      expect(calculate("2", "+", "3")).toBe(5);
    });

    test("should calculate addition with 'add' operator", () => {
      expect(calculate("10", "add", "5")).toBe(15);
    });

    test("should calculate subtraction with - operator", () => {
      expect(calculate("10", "-", "4")).toBe(6);
    });

    test("should calculate subtraction with 'subtract' operator", () => {
      expect(calculate("20", "subtract", "8")).toBe(12);
    });

    test("should calculate multiplication with * operator", () => {
      expect(calculate("45", "*", "2")).toBe(90);
    });

    test("should calculate multiplication with 'multiply' operator", () => {
      expect(calculate("6", "multiply", "7")).toBe(42);
    });

    test("should calculate division with / operator", () => {
      expect(calculate("20", "/", "5")).toBe(4);
    });

    test("should calculate division with 'divide' operator", () => {
      expect(calculate("15", "divide", "3")).toBe(5);
    });

    test("should convert string arguments to numbers", () => {
      expect(calculate("100", "+", "50")).toBe(150);
    });
  });

  describe("Edge Cases and Error Handling", () => {
    test("should handle very large numbers", () => {
      expect(add(1000000, 2000000)).toBe(3000000);
    });

    test("should handle very small numbers", () => {
      expect(add(0.0001, 0.0002)).toBeCloseTo(0.0003);
    });

    test("should handle negative results", () => {
      expect(subtract(5, 10)).toBe(-5);
    });

    test("division by zero should throw error", () => {
      expect(() => divide(5, 0)).toThrow();
    });

    test("calculate should throw error for division by zero", () => {
      expect(() => calculate("10", "/", "0")).toThrow();
    });
  });

  describe("Test Cases from Image Examples", () => {
    // Tests based on @images/calc-basic-operations.png
    test("example 1: 2 + 3 = 5", () => {
      expect(add(2, 3)).toBe(5);
    });

    test("example 2: 10 - 4 = 6", () => {
      expect(subtract(10, 4)).toBe(6);
    });

    test("example 3: 45 * 2 = 90", () => {
      expect(multiply(45, 2)).toBe(90);
    });

    test("example 4: 20 / 5 = 4", () => {
      expect(divide(20, 5)).toBe(4);
    });
  });
});
