import assert from "node:assert/strict";
import { existsSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

test("the production build emits a standard Next.js artifact", { timeout: 120_000 }, () => {
  const buildIdUrl = new URL("../.next/BUILD_ID", import.meta.url);
  rmSync(buildIdUrl, { force: true });

  const command = process.platform === "win32"
    ? [process.env.ComSpec ?? "cmd.exe", ["/d", "/s", "/c", "npm run build"]]
    : ["npm", ["run", "build"]];
  const result = spawnSync(command[0], command[1], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    encoding: "utf8",
  });

  assert.ifError(result.error);
  assert.equal(
    result.status,
    0,
    `Production build failed.\n${result.stdout}\n${result.stderr}`,
  );
  assert.equal(
    existsSync(buildIdUrl),
    true,
    "Production build did not emit .next/BUILD_ID for Vercel.",
  );
});
