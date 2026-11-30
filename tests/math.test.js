import { add, subtract, multiply, divide, isEven, clamp } from "../src/math.js";

describe("add", () => {
  test("returns the sum of two numbers", () => {
    expect(add(1, 2)).toBe(3);
  });
});

// #test
describe("subtract", () => {
  test("returns the difference of two numbers", () => {
    expect(subtract(10, 4)).toBe(6);
  });
});

// describe("multiply", () => {
//   test("returns the product of two numbers", () => {
//     expect(multiply(3, 4)).toBe(12);
//   });

//   // Cover only one of the new short-circuit arms so patch coverage is partial.
//   test("short-circuits when the left factor is zero", () => {
//     expect(multiply(0, 5)).toBe(0);
//   });
// });

// describe("divide", () => {
//   test("returns the quotient of two numbers", () => {
//     expect(divide(10, 2)).toBe(5);
//   });

//   test("throws when dividing by zero", () => {
//     expect(() => divide(1, 0)).toThrow("Cannot divide by zero");
//   });
// });

// describe("isEven", () => {
//   test("detects even and odd numbers", () => {
//     expect(isEven(4)).toBe(true);
//     expect(isEven(5)).toBe(false);
//   });
// });

// describe("clamp", () => {
//   test("clamps values to the given range", () => {
//     expect(clamp(5, 0, 10)).toBe(5);
//     expect(clamp(-1, 0, 10)).toBe(0);
//     expect(clamp(99, 0, 10)).toBe(10);
//   });
// });
