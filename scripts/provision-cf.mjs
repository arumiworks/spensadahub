#!/usr/bin/env node
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const configPath = path.join(root, "cloudflare.config.ts");
const dryRun = process.argv.includes("--dry-run");
const skipMigrate = process.argv.includes("--skip-migrate");

const DB_NAME = "spensadahub-db";
const BUCKET_NAME = "spensadahub-assets";
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const cfEnv = {
  ...process.env,
  CI: "true",
};

function runCapture(cmd, { quiet = false } = {}) {
  console.log(`\n> ${cmd}`);
  if (dryRun) return "";
  try {
    const out = execSync(cmd, {
      cwd: root,
      encoding: "utf8",
      env: cfEnv,
      stdio: ["ignore", "pipe", "pipe"],
    });
    if (!quiet && out?.trim()) {
      process.stdout.write(out);
    }
    return out;
  } catch (err) {
    const stdout = typeof err?.stdout === "string" ? err.stdout : String(err?.stdout ?? "");
    const stderr = typeof err?.stderr === "string" ? err.stderr : String(err?.stderr ?? "");
    if (!quiet) {
      if (stdout.trim()) process.stdout.write(stdout);
      if (stderr.trim()) process.stderr.write(stderr);
    }
    const wrapped = new Error(`${err?.message ?? "Command failed"}\n${stdout}\n${stderr}`);
    wrapped.combinedOutput = `${stdout}\n${stderr}\n${err?.message ?? ""}`;
    throw wrapped;
  }
}

function runInherited(cmd) {
  console.log(`\n> ${cmd}`);
  if (dryRun) return;
  execSync(cmd, {
    cwd: root,
    encoding: "utf8",
    env: cfEnv,
    stdio: "inherit",
  });
}

function parseJson(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    const start = raw.indexOf("[") >= 0 ? raw.indexOf("[") : raw.indexOf("{");
    if (start < 0) return null;
    try {
      return JSON.parse(raw.slice(start));
    } catch {
      return null;
    }
  }
}

function findDatabaseId(payload) {
  const rows = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.result)
      ? payload.result
      : Array.isArray(payload?.databases)
        ? payload.databases
        : [];
  const found = rows.find((row) => row?.name === DB_NAME);
  const id = found?.uuid ?? found?.id ?? "";
  return typeof id === "string" ? id.trim() : "";
}

function readConfiguredDatabaseId() {
  const content = fs.readFileSync(configPath, "utf8");
  return content.match(/id:\s*"([0-9a-f-]{36})"/i)?.[1] ?? "";
}

function writeDatabaseId(dbId) {
  const content = fs.readFileSync(configPath, "utf8");
  const updated = content.replace(/id:\s*"[^"]+"/, `id: "${dbId}"`);
  fs.writeFileSync(configPath, updated, "utf8");
}

console.log("=== SPENSADA HUB — Cloudflare provisioning ===");
console.log(dryRun ? "Mode: DRY RUN (no Cloudflare account changes)" : "Mode: LIVE PROVISIONING");

let dbId = "";
if (dryRun) {
  runCapture(`pnpm exec cf d1 list --name ${DB_NAME}`);
  runCapture(`pnpm exec cf d1 create --name ${DB_NAME} --primary-location-hint apac`);
} else {
  try {
    const listOut = runCapture(`pnpm exec cf d1 list --name ${DB_NAME}`, { quiet: true });
    dbId = findDatabaseId(parseJson(listOut));
    if (dbId) {
      console.log(`D1 database '${DB_NAME}' already exists (id: ${dbId}).`);
    }
  } catch (err) {
    console.warn(`Warning while listing existing D1 databases: ${err.message}`);
  }

  if (!dbId) {
    try {
      const createOut = runCapture(
        `pnpm exec cf d1 create --name ${DB_NAME} --primary-location-hint apac`,
      );
      const created = parseJson(createOut);
      dbId =
        (typeof created?.uuid === "string" && created.uuid) ||
        (typeof created?.id === "string" && created.id) ||
        findDatabaseId(created) ||
        "";
    } catch (err) {
      const combined = String(err?.combinedOutput ?? err?.message ?? "");
      if (!/already exists|7406/i.test(combined)) {
        console.error(
          "\nFailed to resolve D1 database id. Ensure CLOUDFLARE_API_TOKEN has Account -> D1 -> Edit permission.",
        );
        process.exit(1);
      }
    }

    if (!dbId) {
      try {
        const listOutAfter = runCapture(`pnpm exec cf d1 list --name ${DB_NAME}`, { quiet: true });
        dbId = findDatabaseId(parseJson(listOutAfter));
      } catch {
        // handled by validation below
      }
    }
  }

  if (!UUID_REGEX.test(dbId)) {
    console.error(
      "\nFailed to resolve D1 database id. Ensure CLOUDFLARE_API_TOKEN has Account -> D1 -> Edit permission.",
    );
    process.exit(1);
  }

  writeDatabaseId(dbId);
  console.log(`Updated D1 id in cloudflare.config.ts -> ${dbId}`);
}

if (dryRun) {
  runCapture(`pnpm exec cf r2 buckets get --name ${BUCKET_NAME}`);
  runCapture(`pnpm exec cf r2 buckets create --name ${BUCKET_NAME} --location-hint apac`);
} else {
  let bucketExists = false;
  try {
    runCapture(`pnpm exec cf r2 buckets get --name ${BUCKET_NAME}`, { quiet: true });
    bucketExists = true;
    console.log(`R2 bucket '${BUCKET_NAME}' already exists (reusing).`);
  } catch {
    bucketExists = false;
  }

  if (!bucketExists) {
    try {
      runCapture(`pnpm exec cf r2 buckets create --name ${BUCKET_NAME} --location-hint apac`);
      console.log(`Created R2 bucket '${BUCKET_NAME}'.`);
    } catch (err) {
      const combined = String(err?.combinedOutput ?? err?.message ?? "");
      if (/10004|already exists/i.test(combined)) {
        console.log(`R2 bucket '${BUCKET_NAME}' already exists (continuing).`);
      } else if (/10042|enable r2|subscription/i.test(combined)) {
        console.error(
          "\nR2 is not enabled on this Cloudflare account yet. Open Cloudflare Dashboard -> R2 Object Storage -> enable the R2 Free Plan once, then re-run the deploy workflow.",
        );
        process.exit(1);
      } else {
        console.error(`\nFailed to create R2 bucket '${BUCKET_NAME}':\n${combined}`);
        console.error(
          "Ensure CLOUDFLARE_API_TOKEN has Account -> Workers R2 Storage -> Edit permission.",
        );
        process.exit(1);
      }
    }
  }
}

if (!skipMigrate) {
  const migrateId = dbId || readConfiguredDatabaseId();
  runInherited(`pnpm exec cf d1 migrations apply ${migrateId} --dir drizzle`);
} else {
  console.log("\nSkipping remote D1 migrations (--skip-migrate).");
}

console.log(`
=== Next steps ===
1. Add GitHub repository secrets:
   - CLOUDFLARE_API_TOKEN
   - CLOUDFLARE_ACCOUNT_ID
2. Push to main or run the Deploy workflow.
`);
