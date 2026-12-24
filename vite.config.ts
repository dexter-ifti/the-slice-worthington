import { randomUUID } from "node:crypto";
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import viteTsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import vercelConfig from "./vercel.json" with { type: "json" };

const isVercelPreview =
  process.env["VERCEL_ENV"] === "preview" || process.env["VERCEL_TARGET_ENV"] === "staging";

const securityHeaders = Object.fromEntries(
  (vercelConfig.headers.find(({ source }) => source === "/(.*)")?.headers ?? []).map(
    ({ key, value }) => [key, value],
  ),
);

export default defineConfig(({ mode }) => {
  const isWorkers = mode === "workers" || mode === "workers-preview";
  const isWorkersPreview = mode === "workers-preview";

  return {
    define: { __SLICE_BUILD_ID__: JSON.stringify(randomUUID()) },
    plugins: [
      viteTsConfigPaths({
        projects: ["./tsconfig.json"],
      }),
      tailwindcss(),
      tanstackStart({
        server: { entry: "server" },
        pages: [{ path: "/privacy" }],
        prerender: {
          enabled: true,
          crawlLinks: true,
          failOnError: true,
        },
      }),
      nitro(
        isWorkers
          ? {
              preset: "cloudflare_module",
              output: { dir: ".output-workers" },
              cloudflare: {
                deployConfig: true,
                nodeCompat: true,
                wrangler: {
                  name: isWorkersPreview ? "the-slice-preview" : "the-slice",
                  compatibility_date: "2026-12-15",
                  workers_dev: true,
                  preview_urls: false,
                },
              },
              routeRules: {
                "/**": {
                  headers: {
                    ...securityHeaders,
                    ...(isWorkersPreview ? { "x-robots-tag": "noindex" } : {}),
                  },
                },
                "/sw.js": { headers: { "Cache-Control": "no-cache" } },
              },
            }
          : {
              routeRules: isVercelPreview
                ? { "/**": { headers: { "x-robots-tag": "noindex" } } }
                : {},
            },
      ),
      viteReact(),
      {
        name: "native-content-security-policy",
        enforce: "post",
        apply: (_, { command, mode }) => command === "build" && mode === "native",
        buildApp: {
          order: "post",
          async handler({ environments }) {
            const output = environments["client"]?.config.build.outDir;
            if (!output) throw new Error("Missing native client output directory");
            // Only the mobile hero video is used, so keep the desktop one out of the apps.
            await rm(join(output, "media/hero-desktop.mp4"), { force: true });
            const entries = await readdir(output, { recursive: true, withFileTypes: true });

            // React hoists resource hints and stylesheets ahead of the shell's meta tag.
            // Apply CSP before the WebView starts loading those resources.
            for (const entry of entries) {
              if (!entry.isFile() || !entry.name.endsWith(".html")) continue;

              const file = join(entry.parentPath, entry.name);
              const html = await readFile(file, "utf8");
              const head = /<head>(<meta charset="utf-8"\s*\/?>)?/i;
              const csp = html.match(/<meta http-equiv="Content-Security-Policy"[^>]*>/i)?.[0];
              if (!csp || !head.test(html)) {
                throw new Error(`Missing native Content Security Policy in ${file}`);
              }

              const securedHtml = html.replace(csp, "").replace(head, (start) => start + csp);
              await writeFile(file, securedHtml);
            }
          },
        },
      },
    ],
  };
});
