// ====== 三层图片策略 ======
// thumbs/ 卡片预览（~1000px）  large/ 灯箱放大（~1920px）  原图本地存档不进仓库
function thumbPath(p) {
  if (/\.(png|jpe?g)$/i.test(p)) {
    return "thumbs/" + p.replace(/\.(png|jpe?g)$/i, ".webp");
  }
  return p;
}
function largePath(p) {
  if (/\.(png|jpe?g)$/i.test(p)) {
    return "large/" + p.replace(/\.(png|jpe?g)$/i, ".webp");
  }
  return p;
}

// ====== 视频走 videos_web/ 下的压缩版本（统一 mp4） ======
function videoPath(p) {
  if (/\.(mp4|mkv|mov|webm)$/i.test(p)) {
    return "videos_web/" + p.replace(/\.(mp4|mkv|mov|webm)$/i, ".mp4");
  }
  return p;
}

// ====== 入口分流：首页 / 详情页 ======
document.addEventListener("DOMContentLoaded", () => {
  renderFooterSocials();
  const detailEl = document.getElementById("detail");
  if (detailEl) {
    renderDetail(detailEl);
    return;
  }
  const contentEl = document.getElementById("content");
  if (contentEl) renderHome(contentEl);
});

// ====== 页脚社交链接 ======
function renderFooterSocials() {
  const root = document.getElementById("footer-socials");
  if (!root) return;
  root.innerHTML = PROFILE.socials
    .map((s) => {
      const isMail = (s.href || "").startsWith("mailto:");
      const target = isMail ? "" : ` target="_blank" rel="noopener"`;
      const attr = isMail ? ` data-email="${s.href.replace("mailto:", "")}"` : "";
      return `<a class="social-btn ${s.color || "yellow"}" href="${s.href}"${target}${attr}>${s.label}</a>`;
    })
    .join("");

  // 拦截邮箱点击 → 弹出联系方式窗口
  root.querySelectorAll("a[data-email]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openContactModal(el.dataset.email);
    });
  });

  ensureContactModal();
}

// ====== 联系方式弹窗 ======
function ensureContactModal() {
  if (document.getElementById("contact-modal")) return;
  const modal = document.createElement("div");
  modal.id = "contact-modal";
  modal.className = "contact-overlay";
  modal.innerHTML = `
    <div class="contact-card" role="dialog" aria-labelledby="contact-title">
      <button class="contact-close" aria-label="关闭">×</button>
      <h3 id="contact-title">联系方式</h3>
      <button class="contact-email" type="button" id="contact-email-btn">
        <span class="contact-email-text"></span>
        <span class="contact-email-hint">点击复制</span>
      </button>
    </div>
  `;
  document.body.appendChild(modal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeContactModal();
  });
  modal.querySelector(".contact-close").addEventListener("click", closeContactModal);

  const emailBtn = modal.querySelector("#contact-email-btn");
  emailBtn.addEventListener("click", async () => {
    const email = emailBtn.querySelector(".contact-email-text").textContent;
    try {
      await navigator.clipboard.writeText(email);
      const hint = emailBtn.querySelector(".contact-email-hint");
      const original = hint.textContent;
      hint.textContent = "已复制 ✓";
      emailBtn.classList.add("copied");
      setTimeout(() => {
        hint.textContent = original;
        emailBtn.classList.remove("copied");
      }, 1500);
    } catch (_) {
      window.location.href = `mailto:${email}`;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeContactModal();
  });
}

function openContactModal(email) {
  const modal = document.getElementById("contact-modal");
  if (!modal) return;
  modal.querySelector(".contact-email-text").textContent = email;
  modal.classList.add("active");
}
function closeContactModal() {
  document.getElementById("contact-modal")?.classList.remove("active");
}

// ====== 首页 ======
function renderHome(root) {
  root.innerHTML = Object.values(PORTFOLIO).map(renderSection).join("");
}

function renderSection(cat) {
  const cols = cat.items.length >= 4 ? "cols-4" : "cols-3";
  const cards = cat.items.map((item) => renderCard(cat, item)).join("");
  return `
    <section class="section ${cat.color}" id="${cat.id}">
      <div class="section-head">
        <h2 class="cat-title ${cat.color}">${cat.title}</h2>
        <span class="count">共 ${String(cat.items.length).padStart(2, "0")} 件</span>
      </div>
      <div class="grid ${cols}">${cards}</div>
    </section>
  `;
}

function renderCard(cat, item) {
  const href = `detail.html?cat=${cat.id}&id=${item.id}`;
  const isVideo = item.coverType === "video" || /\.(mp4|mkv|webm|mov)$/i.test(item.cover);
  const cover = encodePath(isVideo ? videoPath(item.cover) : thumbPath(item.cover));
  const thumb = isVideo
    ? `<video src="${cover}" muted loop playsinline preload="metadata"
              onmouseenter="this.play()" onmouseleave="this.pause()"></video>
       <span class="badge play">▶ 视频</span>`
    : `<img src="${cover}" alt="${item.title}" loading="lazy" decoding="async">`;
  return `
    <a class="card" href="${href}">
      <div class="thumb">${thumb}</div>
      <div class="card-body">
        <h3>${item.title}</h3>
        <span class="arrow">→</span>
      </div>
    </a>
  `;
}

// ====== 描述块 ======
function renderDescription(desc, color) {
  if (!desc) return "";
  const c = color || "blue";
  const roleHtml = desc.role
    ? `
      <div class="desc-block">
        <span class="desc-label ${c}">我的角色</span>
        <p class="desc-text">${desc.role}</p>
      </div>`
    : "";
  const objHtml = desc.objective
    ? `
      <div class="desc-block">
        <span class="desc-label ${c}">玩法目标</span>
        <p class="desc-text">${desc.objective}</p>
      </div>`
    : "";
  const featHtml = (desc.features || []).length
    ? `
      <div class="desc-block full">
        <span class="desc-label ${c}">核心玩法</span>
        <div class="feature-grid">
          ${desc.features
            .map(
              (f, i) => `
              <div class="feature-card">
                <span class="feature-num">${String(i + 1).padStart(2, "0")}</span>
                <h4>${f.title}</h4>
                <p>${f.desc}</p>
              </div>`
            )
            .join("")}
        </div>
      </div>`
    : "";
  return `<section class="description">${roleHtml}${objHtml}${featHtml}</section>`;
}

// ====== 详情页 ======
function renderDetail(root) {
  const params = new URLSearchParams(location.search);
  const found = findItem(params.get("cat"), params.get("id"));
  if (!found) {
    root.innerHTML = `
      <a class="back" href="index.html">← 返回首页</a>
      <h1 style="font-size:48px;margin-top:30px;">404 — 未找到作品</h1>
      <p style="margin-top:14px;">未找到该作品，请返回首页。</p>
    `;
    return;
  }
  const { category, item } = found;
  document.title = `${item.title} — KEV欧阳`;

  const descHtml = renderDescription(item.description, category.color);

  const taglineHtml = item.tagline
    ? `<p class="tagline">${item.tagline}</p>`
    : "";

  const linksHtml = (item.links || []).length
    ? `
      <div class="link-row">
        ${item.links
          .map(
            (l) => `<a class="ext-link ${l.color || "blue"}" href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`
          )
          .join("")}
      </div>`
    : "";

  const videosHtml = item.videos.length
    ? `
      <div class="media-block">
        <h2>视频</h2>
        <div class="video-row ${item.videos.length === 2 ? "two" : ""}">
          ${item.videos
            .map(
              (v) => `
              <div class="video-wrap">
                <span class="label">${v.label}</span>
                <video src="${encodePath(videoPath(v.src))}" controls preload="metadata"></video>
              </div>`
            )
            .join("")}
        </div>
      </div>`
    : "";

  const imagesHtml = item.images.length
    ? `
      <div class="media-block">
        <h2>图集</h2>
        <div class="image-grid">
          ${item.images
            .map(
              (src, i) => `
              <div class="image-item" data-src="${encodePath(largePath(src))}">
                <img src="${encodePath(thumbPath(src))}" alt="${item.title} ${i + 1}" loading="lazy" decoding="async">
              </div>`
            )
            .join("")}
        </div>
      </div>`
    : "";

  root.innerHTML = `
    <a class="back" href="index.html#${category.id}">← 返回${category.title}</a>
    <div class="detail-head">
      <div>
        <span class="cat-tag ${category.color}">${category.title}</span>
        <h1>${item.title}</h1>
        ${taglineHtml}
      </div>
      <span class="tape">作品编号 · ${item.id}</span>
    </div>
    ${linksHtml}
    ${descHtml}
    ${videosHtml}
    ${imagesHtml}
  `;

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  root.querySelectorAll(".image-item").forEach((el) => {
    el.addEventListener("click", () => {
      lightboxImg.src = el.dataset.src;
      lightbox.classList.add("active");
    });
  });
  lightbox?.addEventListener("click", () => lightbox.classList.remove("active"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox?.classList.remove("active");
  });
}
