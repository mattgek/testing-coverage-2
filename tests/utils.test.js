import { identity, range, pick, unique, retry } from "../src/utils.js";

describe("utils", () => {
  test("identity", () => {
    expect(identity(7)).toBe(7);
  });

  test("range", () => {
    expect(range(1, 3)).toEqual([1, 2, 3]);
  });

  test("pick", () => {
    expect(pick({ a: 1, b: 2, c: 3 }, ["a", "c"])).toEqual({ a: 1, c: 3 });
  });

  test("unique", () => {
    expect(unique([1, 2, 2, 3])).toEqual([1, 2, 3]);
  });

  test("retry succeeds", () => {
    expect(retry(() => 42, 2)).toBe(42);
  });

  test("retry rethrows last error", () => {
    let attempts = 0;
    expect(() =>
      retry(() => {
        attempts += 1;
        throw new Error("boom");
      }, 2),
    ).toThrow("boom");
    expect(attempts).toBe(2);
  });
});
