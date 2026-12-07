// Builds a self-contained preview of the site into ./build-artifact – used for the
// Claude artifact (or any static host that serves the site from a sub-path):
//   - relative asset paths (PUBLIC_URL=".")
//   - in-memory routing (the preview has no real URLs for /adatvedelem etc.)
//   - quote form in demo mode: it never sends anything
//   - no Meta Pixel and no cookie banner
const { spawnSync } = require("child_process");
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

process.exit(result.status === null ? 1 : result.status);
