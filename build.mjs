
// Copies Scramjet client files into ./dist for static hosting.
import {
  cpSync,
  rmSync,
  mkdirSync,
  existsSync,
  readdirSync,
  writeFileSync
} from "node:fs";

import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import {
  fileURLToPath,
  pathToFileURL
} from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, "dist");
const require = createRequire(import.meta.url);

function pkgDist(name) {
  const parts = name.split("/");
  let dir = here;

  for (let i = 0; i < 6; i++) {
    const root = join(dir, "node_modules", ...parts);

    if (existsSync(root)) {
      const d = join(root, "dist");

      if (!existsSync(d)) {
        throw new Error(
          name + " is installed but has no dist folder. It contains: " +
          readdirSync(root).join(", ")
        );
      }

      return d;
    }

    dir = dirname(dir);
  }

  throw new Error(name + " is not installed (run npm install first)");
}

const { controllerPath } = await import(
  "@mercuryworkshop/scramjet-controller/path"
);

let scramjetPath;

try {
  ({ scramjetPath } = await import(
    "@mercuryworkshop/scramjet/path"
  ));
} catch {
  const ctrlPkg = require.resolve(
    "@mercuryworkshop/scramjet-controller/package.json"
  );

  const req = createRequire(ctrlPkg);

  ({ scramjetPath } = await import(
    pathToFileURL(
      req.resolve("@mercuryworkshop/scramjet/path")
    ).href
  ));
}

rmSync(dist, {
  recursive: true,
  force: true
});

mkdirSync(dist, {
  recursive: true
});

if (existsSync(join(here, "public"))) {
  cpSync(join(here, "public"), dist, {
    recursive: true
  });
} else {
  for (const f of ["index.html", "sw.js"]) {
    if (!existsSync(join(here, f))) {
      throw new Error(
        "Missing " + f +
        " (put it next to build.mjs or in a public folder)"
      );
    }

    cpSync(f === "index.html" ? join(here, f) : join(here, f),
      join(dist, f));
  }
}

cpSync(scramjetPath, join(dist, "scramjet"), {
  recursive: true
});

cpSync(controllerPath, join(dist, "controller"), {
  recursive: true
});

cpSync(
  pkgDist("@mercuryworkshop/libcurl-transport"),
  join(dist, "libcurl"),
  { recursive: true }
);

let utilsFile = null;

try {
  const u = pkgDist("@mercuryworkshop/scramjet-utils");

  cpSync(u, join(dist, "utils"), {
    recursive: true
  });

  const js = readdirSync(join(dist, "utils"))
    .filter(f => /\.js$/.test(f) && !/\.map$/.test(f));

  utilsFile =
    js.find(f => /utils/i.test(f)) ||
    js[0] ||
    null;

} catch (e) {
  console.warn("scramjet-utils not copied:", e.message);
}

writeFileSync(
  join(dist, "manifest.json"),
  JSON.stringify({
    utils: utilsFile ? "utils/" + utilsFile : null
  })
);

console.log(
  "Built ./dist (utils:",
  utilsFile || "none",
  ")"
);
