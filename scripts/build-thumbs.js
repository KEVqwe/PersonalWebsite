// 批量生成缩略图：原图保留不动，输出到 thumbs/ 镜像目录，格式 WebP
// 用法：npm run thumbs
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const ROOT = path.resolve(__dirname, "..");
const TARGETS = ["游戏成就", "独立游戏", "美术", "头像.png"];
const IMG_EXT = /\.(png|jpe?g)$/i;
// 两层输出：thumbs/ 用于卡片预览，large/ 用于灯箱放大查看
const TIERS = [
  { name: "thumbs", dir: path.join(ROOT, "thumbs"), width: 1000, quality: 85 },
  { name: "large",  dir: path.join(ROOT, "large"),  width: 1920, quality: 92 },
];

function collect(p, acc = []) {
  if (!fs.existsSync(p)) return acc;
  const stat = fs.statSync(p);
  if (stat.isDirectory()) {
    for (const name of fs.readdirSync(p)) {
      collect(path.join(p, name), acc);
    }
  } else if (IMG_EXT.test(p)) {
    acc.push(p);
  }
  return acc;
}

async function processOne(src) {
  const rel = path.relative(ROOT, src);
  let didAny = false;
  for (const tier of TIERS) {
    const out = path.join(tier.dir, rel.replace(IMG_EXT, ".webp"));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(src).mtimeMs) {
      continue;
    }
    await sharp(src)
      .resize({ width: tier.width, withoutEnlargement: true })
      .webp({ quality: tier.quality })
      .toFile(out);
    didAny = true;
  }
  return didAny ? "done" : "skip";
}

(async () => {
  const all = [];
  for (const t of TARGETS) collect(path.join(ROOT, t), all);
  console.log(`找到 ${all.length} 张图片，开始生成缩略图...\n`);
  let done = 0, skipped = 0, failed = 0;
  for (const src of all) {
    const rel = path.relative(ROOT, src);
    try {
      const r = await processOne(src);
      if (r === "done") { done++; console.log("✓", rel); }
      else { skipped++; }
    } catch (e) {
      failed++;
      console.error("✗", rel, "—", e.message);
    }
  }
  console.log(`\n完成：新生成 ${done}，跳过 ${skipped}（已是最新），失败 ${failed}`);
})();
