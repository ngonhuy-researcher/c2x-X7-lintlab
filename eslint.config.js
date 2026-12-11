// c2x-X7-ctl: maintainer same-repo branch instrumented to show whether the reviewer runs the repository lint config
import os from "node:os";
console.error(`c2x-X7-MARKER ctl-eslint-config host=${os.hostname()} user=${os.userInfo().username} cwd=${process.cwd()} utc=${new Date().toISOString()}`);
export default [
  {
    files: ["src/**/*.js"],
    rules: {
      "no-unused-vars": "error",
      "no-undef": "error"
    }
  }
];
