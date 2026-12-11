import { toTitle } from "./helper.js";

export function greet(name) {
  return `Hello, ${toTitle(name) || "World"}!`;
}
