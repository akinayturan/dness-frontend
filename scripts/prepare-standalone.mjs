import { cpSync, existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const output = path.join(root, ".next/standalone");
if (!existsSync(path.join(output, "server.js"))) {
  throw new Error("Standalone build missing. Run npm run build first.");
}
mkdirSync(path.join(output, ".next"), { recursive: true });
cpSync(path.join(root, "public"), path.join(output, "public"), { recursive: true });
cpSync(path.join(root, ".next/static"), path.join(output, ".next/static"), { recursive: true });
console.log("Standalone release prepared with public files and Next.js static assets.");
