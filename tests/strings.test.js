import {
  capitalize,
  reverse,
  truncate,
  slugify,
  countWords,
} from "../src/strings.js";

describe("strings", () => {
  test("capitalize", () => {
    expect(capitalize("")).toBe("");
    expect(capitalize("hello")).toBe("Hello");
  });

  // test 2n
  test("reverse", () => {
    expect(reverse("abc")).toBe("cba");
  });

  test("truncate", () => {
    expect(truncate("hi", 5)).toBe("hi");
    expect(truncate("hello world", 5)).toBe("hello...");
  });

  test("slugify", () => {
    expect(slugify(" Hello World! ")).toBe("hello-world");
  });

  test("countWords", () => {
    expect(countWords("  one two  three ")).toBe(3);
  });
});
