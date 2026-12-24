// Writes src/data/licenses.json, the open-source notices shown at /licenses.
// Run `npm run licenses` after changing a dependency that ships in the app.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
// Packages imported by the app, whose own dependencies are followed below.
// Server and build tools are left out because they are not in the app.
const shipped = [
  "@capacitor/android",
  "@capacitor/app",
  "@capacitor/browser",
  "@capacitor/core",
  "@capacitor/ios",
  "@capacitor/splash-screen",
  "@capacitor/status-bar",
  "@fontsource/montserrat",
  "@tanstack/react-query",
  "@tanstack/react-router",
  "@tanstack/react-start-client",
  "clsx",
  "lucide-react",
  "react",
  "react-dom",
  "tailwind-merge",
];

const names = new Set();
const licenses = new Map();

function add(name, text) {
  const normalized = text.replace(/\r\n/g, "\n").trim();
  licenses.set(normalized, [...(licenses.get(normalized) ?? []), name]);
}

async function visit(name) {
  if (names.has(name)) return;
  names.add(name);
  const directory = join(root, "node_modules", name);
  const manifest = JSON.parse(await readFile(join(directory, "package.json"), "utf8"));
  const file = (await readdir(directory)).find((entry) => /^licen[cs]e(\.|$)/i.test(entry));
  if (file) {
    add(name, await readFile(join(directory, file), "utf8"));
  } else if (manifest.license === "MIT") {
    const author = manifest.author?.name ?? manifest.author ?? `${name} contributors`;
    const mit = await readFile(join(root, "node_modules/react/LICENSE"), "utf8");
    add(name, mit.replace(/^Copyright .*$/m, `Copyright (c) ${author}`));
  } else {
    throw new Error(`No licence text found for ${name} (${manifest.license})`);
  }
  for (const dependency of Object.keys(manifest.dependencies ?? {})) await visit(dependency);
}

for (const name of shipped) await visit(name);

// Native libraries that Capacitor adds to the Android and iOS apps.
add(
  "AndroidX, Kotlin and Apache Cordova",
  await readFile(join(root, "node_modules/typescript/LICENSE.txt"), "utf8"),
);

const output = [...licenses].map(([text, packages]) => ({ packages: packages.sort(), text }));
output.sort((a, b) => a.packages[0].localeCompare(b.packages[0]));
await writeFile(join(root, "src/data/licenses.json"), `${JSON.stringify(output, null, 2)}\n`);
console.log(`${names.size} packages, ${output.length} licence texts`);
