// GitHub Pages has no rewrites: copy the SPA shell into every known route so
// deep links return 200, and keep 404.html for unknown paths.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const shell = join(dist, "index.html");
// Only public projects have detail pages (confidential ones live after `ndaProjects`).
const data = readFileSync("src/data/projects.ts", "utf8").split("export const ndaProjects")[0];
const slugs = [...data.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
const routes = ["projects", "services", "experience", "stack", "about", "contact", ...slugs.map((s) => `projects/${s}`)];

for (const route of routes) {
  mkdirSync(join(dist, route), { recursive: true });
  copyFileSync(shell, join(dist, route, "index.html"));
}
copyFileSync(shell, join(dist, "404.html"));
writeFileSync(join(dist, ".nojekyll"), "");
console.log(`spa-routes: ${routes.length} routes + 404.html`);
