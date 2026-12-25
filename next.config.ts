import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

// When this site lives inside the Mock-Websites npm workspace, the shared
// node_modules sit one level up. As a standalone repo, no override is needed.
const parent = path.join(__dirname, "..");
let inWorkspace = false;
try {
  inWorkspace = Boolean(JSON.parse(fs.readFileSync(path.join(parent, "package.json"), "utf8")).workspaces);
} catch {
  inWorkspace = false;
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(inWorkspace ? { turbopack: { root: parent }, outputFileTracingRoot: parent } : {}),
};

export default nextConfig;
