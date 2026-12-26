import fs from "node:fs";
import path from "node:path";

const configPath = path.resolve(import.meta.dirname, "..", "cloudflare.config.ts");
const content = fs.readFileSync(configPath, "utf8");
const match = content.match(/id:\s*"([0-9a-f-]{36})"/i);
if (!match?.[1]) {
  console.error("Could not read the D1 database id from cloudflare.config.ts.");
  process.exit(1);
}
process.stdout.write(match[1]);
