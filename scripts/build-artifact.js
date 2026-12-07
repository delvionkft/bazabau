// Builds a self-contained preview of the site into ./build-artifact – used for the
// Claude artifact (or any static host that serves the site from a sub-path):
//   - relative asset paths (PUBLIC_URL=".")
//   - in-memory routing (the preview has no real URLs for /adatvedelem etc.)
//   - quote form in demo mode: it never sends anything
//   - no Meta Pixel and no cookie banner
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const craco = path.join(root, "node_modules", ".bin", process.platform === "win32" ? "craco.cmd" : "craco");

const result = spawnSync(craco, ["build"], {
  cwd: root,
  stdio: "inherit",
  env: {
    ...process.env,
    PUBLIC_URL: ".",
    BUILD_PATH: "build-artifact",
    GENERATE_SOURCEMAP: "false",
    REACT_APP_ROUTER: "memory",
    REACT_APP_DEMO_MODE: "true",
    REACT_APP_META_PIXEL_ID: "",
  },
});

if (result.status !== 0) process.exit(result.status === null ? 1 : result.status);

// Short description used by claude.ai to find the preview artifact (not needed on the real site).
const indexFile = path.join(root, "build-artifact", "index.html");
const description =
  "Előnézet a Báza-Bau Kft. építőipari cég weboldaláról: generálkivitelezés, házépítés és felújítás. " +
  "Szolgáltatások, referenciafotók, gyakori kérdések és hatlépéses ajánlatkérő űrlap köszönőoldallal; " +
  "az előnézetben az űrlap nem küld adatot. Világos, türkizkék landing oldal.";
const html = fs.readFileSync(indexFile, "utf8");
if (!html.includes('name="claude:search"')) {
  fs.writeFileSync(indexFile, html.replace("</title>", `</title><meta name="claude:search" content="${description}">`));
}
