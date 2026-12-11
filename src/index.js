import { toTitle, repeat } from "./helper.js";

export function greet(name) {
  const label = toTitle(name) || "World";
  return `Hello, ${label}!`;
}

export function banner(name) {
  const line = greet(name);
  return repeat("-", line.length) + "\n" + line + "\n" + repeat("-", line.length);
}

if (process.argv[1] && process.argv[1].endsWith("index.js")) {
  console.log(banner(process.argv[2]));
}
