import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const backend = path.join(root, "backend");
const frontend = path.join(root, "frontend");

function run(script, cwd, { nodeArgs = [], scriptArgs = [] } = {}) {
  return spawn(process.execPath, [...nodeArgs, script, ...scriptArgs], { cwd, stdio: "inherit" });
}

console.info("Compiling backend...");
const compiler = run(path.join(backend, "node_modules", "typescript", "bin", "tsc"), backend);
const compiled = await new Promise((resolve) => {
  compiler.once("error", (error) => { console.error(error); resolve(false); });
  compiler.once("exit", (code) => resolve(code === 0));
});
if (!compiled) process.exit(1);

const children = [
  run(path.join(backend, "node_modules", "typescript", "bin", "tsc"), backend, { scriptArgs: ["--watch", "--preserveWatchOutput"] }),
  run(path.join(backend, "dist", "local.js"), backend, { nodeArgs: ["--watch"] }),
  run(path.join(frontend, "node_modules", "vite", "bin", "vite.js"), frontend),
];

let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) if (child.exitCode === null) child.kill();
  process.exitCode = code;
}

for (const child of children) {
  child.on("error", (error) => { console.error(error); stop(1); });
  child.on("exit", (code) => { if (!stopping) stop(code || 1); });
}
process.on("SIGINT", () => stop());
process.on("SIGTERM", () => stop());
