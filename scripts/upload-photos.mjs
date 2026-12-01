#!/usr/bin/env node
/* Upload a folder of .webp photos to Cloudinary.
   Usage: node scripts/upload-photos.mjs <dir> <cloudinary-folder>
   e.g.   node scripts/upload-photos.mjs ./v1-webp sandbox-v3/v1
   Each file keeps its name as the public ID (v1-01.webp -> sandbox-v3/v1/v1-01)
   and is stored as WebP. Credentials come from CLOUDINARY_URL
   (cloudinary://<key>:<secret>@<cloud>) in the environment or in .env.local. */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

const [dir, folder] = process.argv.slice(2);
if (!dir || !folder) {
  console.error("Usage: node scripts/upload-photos.mjs <dir> <cloudinary-folder>");
  process.exit(1);
}

let url = process.env.CLOUDINARY_URL;
if (!url && existsSync(".env.local")) {
  url = readFileSync(".env.local", "utf8").match(/^CLOUDINARY_URL=(.+)$/m)?.[1]?.trim();
}
const m = url?.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
if (!m) {
  console.error("Set CLOUDINARY_URL=cloudinary://<key>:<secret>@<cloud> in .env.local or the environment.");
  process.exit(1);
}
const [, key, secret, cloud] = m;

const files = readdirSync(dir).filter((f) => extname(f).toLowerCase() === ".webp").sort();
if (!files.length) {
  console.error(`No .webp files in ${dir}`);
  process.exit(1);
}

for (const f of files) {
  const params = { asset_folder: folder, format: "webp", overwrite: "true", public_id: `${folder}/${basename(f, extname(f))}`, timestamp: String(Math.floor(Date.now() / 1000)) };
  const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join("&");
  const body = new FormData();
  for (const [k, v] of Object.entries(params)) body.append(k, v);
  body.append("api_key", key);
  body.append("signature", createHash("sha1").update(toSign + secret).digest("hex"));
  body.append("file", new Blob([readFileSync(join(dir, f))], { type: "image/webp" }), f);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body });
  const json = await res.json();
  if (!res.ok) {
    console.error(`${f}: ${json.error?.message ?? res.status}`);
    process.exitCode = 1;
    continue;
  }
  console.log(`${f} -> ${json.secure_url} (${json.format}, ${json.width}x${json.height}, ${Math.round(json.bytes / 1024)} KB)`);
}
