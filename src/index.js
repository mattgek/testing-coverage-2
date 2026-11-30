import { add, multiply, isEven, clamp } from "./math.js";
import { capitalize, slugify, countWords } from "./strings.js";
import { range, unique, pick } from "./utils.js";

const sum = add(21, 21);
const product = multiply(6, 7);
const words = countWords("hello world from testing");
const slug = slugify("Hello World From Testing!");
const numbers = range(1, 5);
const deduped = unique([1, 2, 2, 3, 3, 3]);
const selected = pick({ a: 1, b: 2, c: 3 }, ["a", "c"]);

console.log("sum:", sum);
console.log("product:", product);
console.log("even?", isEven(sum));
console.log("clamped:", clamp(150, 0, 100));
console.log("title:", capitalize("coverage"));
console.log("slug:", slug);
console.log("word count:", words);
console.log("range:", numbers);
console.log("unique:", deduped);
console.log("picked:", selected);
