// 公開する静的ファイルの検査。public/ の中身が、一覧（パスと SHA-256）と一致しなければ止める。
// 一覧に無いファイルを public/ に置くと、参照していなくても URL で開けてしまうため。
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const pub = join(root, "public");
const manifest = JSON.parse(readFileSync(join(root, "scripts/public-manifest.json"), "utf8"));
const walk = (d) =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(d, e.name)) : [relative(pub, join(d, e.name))],
  );
const files = walk(pub).filter((f) => !f.endsWith(".DS_Store")).sort();
const errors = [];
for (const f of files) {
  const sha = createHash("sha256").update(readFileSync(join(pub, f))).digest("hex");
  if (!(f in manifest.files)) errors.push(`一覧に無いファイル: ${f}`);
  else if (manifest.files[f] !== sha) errors.push(`内容が一覧と違う: ${f}`);
}
for (const f of Object.keys(manifest.files)) if (!files.includes(f)) errors.push(`一覧にあるのに無い: ${f}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`public/ ${files.length} ファイル：一覧と一致`);
