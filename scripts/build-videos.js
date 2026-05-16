// 批量压缩视频：原视频保留不动，输出到 videos_web/ 镜像目录，统一编码 H.264 + AAC
// 用法：npm run videos
const { execFileSync, spawnSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "videos_web");
const TARGETS = ["独立游戏", "美术", "音乐"];
const VID_EXT = /\.(mp4|mkv|mov|webm)$/i;
const CRF = 26;            // 23 高画质 / 26 平衡 / 28 偏小
const PRESET = "medium";
const MAX_HEIGHT = 1080;   // 限制最大高度，超出按比例缩

function findFfmpeg() {
  const candidates = [
    "ffmpeg",
    "C:\\Users\\ouyan\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-8.1.1-full_build\\bin\\ffmpeg.exe",
  ];
  for (const c of candidates) {
    try {
      spawnSync(c, ["-version"], { stdio: "ignore" });
      const r = spawnSync(c, ["-version"]);
      if (r.status === 0 || r.status === null) return c;
    } catch (_) {}
  }
  return candidates[1]; // fall back to absolute path
}

const FFMPEG = findFfmpeg();
console.log("使用 ffmpeg:", FFMPEG, "\n");

function collect(p, acc = []) {
  if (!fs.existsSync(p)) return acc;
  const stat = fs.statSync(p);
  if (stat.isDirectory()) {
    for (const name of fs.readdirSync(p)) collect(path.join(p, name), acc);
  } else if (VID_EXT.test(p)) {
    acc.push(p);
  }
  return acc;
}

function humanSize(bytes) {
  return (bytes / 1024 / 1024).toFixed(1) + " MB";
}

function processOne(src) {
  const rel = path.relative(ROOT, src);
  // 输出统一为 .mp4（mkv 也转 mp4，浏览器更友好）
  const out = path.join(OUT_DIR, rel.replace(VID_EXT, ".mp4"));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(src).mtimeMs) {
    return { status: "skip" };
  }

  const args = [
    "-y",
    "-i", src,
    "-vf", `scale=-2:'min(${MAX_HEIGHT},ih)'`,
    "-c:v", "libx264",
    "-preset", PRESET,
    "-crf", String(CRF),
    "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    "-c:a", "aac",
    "-b:a", "128k",
    "-ac", "2",
    out,
  ];
  try {
    execFileSync(FFMPEG, args, { stdio: ["ignore", "ignore", "ignore"] });
    const sIn = fs.statSync(src).size;
    const sOut = fs.statSync(out).size;
    return { status: "done", from: sIn, to: sOut };
  } catch (e) {
    return { status: "error", msg: e.message };
  }
}

(async () => {
  const all = [];
  for (const t of TARGETS) collect(path.join(ROOT, t), all);
  all.sort((a, b) => fs.statSync(a).size - fs.statSync(b).size); // 小的先
  console.log(`找到 ${all.length} 个视频。开始压缩...\n`);

  let totalIn = 0, totalOut = 0, done = 0, skipped = 0, failed = 0;
  for (const src of all) {
    const rel = path.relative(ROOT, src);
    const inSize = fs.statSync(src).size;
    process.stdout.write(`处理 ${rel} (${humanSize(inSize)}) ... `);
    const t0 = Date.now();
    const r = processOne(src);
    const dt = ((Date.now() - t0) / 1000).toFixed(1);
    if (r.status === "done") {
      done++; totalIn += r.from; totalOut += r.to;
      console.log(`✓ ${humanSize(r.from)} → ${humanSize(r.to)} (${dt}s)`);
    } else if (r.status === "skip") {
      skipped++;
      console.log("跳过（已是最新）");
    } else {
      failed++;
      console.log("✗ " + r.msg);
    }
  }
  console.log(`\n完成：${done} 个压缩，${skipped} 跳过，${failed} 失败`);
  if (totalIn > 0) {
    console.log(`总体: ${humanSize(totalIn)} → ${humanSize(totalOut)} (压缩率 ${(100 * (1 - totalOut / totalIn)).toFixed(1)}%)`);
  }
})();
