import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const frontendBuild = path.join(__dirname, "dist");
const backendTemplates = path.join(__dirname, "..", "Backend", "templates");
const backendStatic = path.join(__dirname, "..", "Backend", "static");

// Ensure folders exist
fs.ensureDirSync(backendTemplates);
fs.ensureDirSync(backendStatic);

// Clear old static assets
fs.emptyDirSync(backendStatic);

// 🔹 Add logging here
console.log("📦 Copying React build...");
console.log(`→ Templates: ${backendTemplates}`);
console.log(`→ Static: ${backendStatic}`);

// Copy index.html → templates
fs.copyFileSync(
  path.join(frontendBuild, "index.html"),
  path.join(backendTemplates, "index.html")
);

// Copy assets → static
fs.copySync(
  path.join(frontendBuild, "assets"),
  path.join(backendStatic, "assets"),
  { overwrite: true }
);

console.log("✅ React build copied to Django templates/ and static/");
