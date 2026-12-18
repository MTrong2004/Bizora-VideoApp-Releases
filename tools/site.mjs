import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { features, guides } from './content.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const origin = 'https://videoai.bizora.com.vn/';
const store = 'https://apps.microsoft.com/detail/9p2stg6zr2km';
const installer = 'https://github.com/MTrong2004/Bizora-VideoApp-Releases/releases/latest';
const previews = JSON.parse(read('previews.json')).screens;
const home = read('index.html');
const pages = [...features, ...guides];
const urls = new Set(['', 'privacy/', 'terms/', 'refund/', 'data-deletion/']);
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function read(file) {
  return readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
}

function output(file, content) {
  content = content.replace(/^ +$/gm, '');
  if (existsSync(file) && read(file) === content) return;
  if (process.argv.includes('--check')) throw Error(`Regenerate ${file} with node tools/site.mjs`);
  mkdirSync(dirname(file), {recursive: true});
  writeFileSync(file, content);
}

function path(page, lang) {
  const base = lang === 'vi' ? 'vi/' : '';
  if (!page) return base;
  const section = guides.includes(page) ? (base ? 'huong-dan' : 'guides') : (base ? 'tinh-nang' : 'features');
  return `${base}${section}/${page[lang][0]}/`;
}

function discovery(lang, root) {
  const vi = lang === 'vi';
  const list = items => items.map(item => {
    const [, title, description] = item[lang];
    return `<li><a href="${root}${path(item,lang)}"><h3>${escape(title)}</h3><p>${escape(description)}</p></a></li>`;
  }).join('\n        ');
  return `<section class="container topics" id="features">
      <h2>${vi ? 'Bạn muốn làm video gì?' : 'Explore video tools'}</h2>
      <ul>${list(features)}</ul>
    </section>
    <section class="container topics" id="learn">
      <h2>${vi ? 'Hướng dẫn dựng video' : 'Video editing guides'}</h2>
      <ul>${list(guides)}</ul>
    </section>`;
}

function downloads(vi) {
  return `<div class="hero-actions">
      <a class="shiny-cta" href="${store}"><span class="shiny-cta-inner">${vi ? 'Tải từ Microsoft Store' : 'Get on Microsoft Store'}</span></a>
      <a class="btn-noir-secondary" id="hero-download-btn" href="${installer}">${vi ? 'Tải bộ cài Windows' : 'Direct installer'}</a>
    </div>`;
}

function vietnameseHome() {
  return `<section class="hero">
    <bizora-hero-ambient class="hero-stage">
      <div class="hero-ambient-backdrop" aria-hidden="true">
        <video class="hero-ambient-video" poster="../assets/videos/hero-ambient-poster.webp" width="1280" height="720" preload="metadata" autoplay muted loop playsinline>
          <source src="../assets/videos/hero-ambient.webm" type="video/webm">
          <source src="../assets/videos/hero-ambient.mp4" type="video/mp4">
        </video>
        <div class="hero-ambient-scrim"></div>
      </div>
      <div class="container hero-inner">
        <a class="hero-store-eyebrow" href="${store}"><bizora-icon name="microsoft" size="15"></bizora-icon>Bizora Video Studio trên Microsoft Store</a>
        <h1 class="hero-title"><span class="hero-grad-line">Phần mềm tạo video AI</span>cho <span class="hero-accent">Windows</span></h1>
        <p class="hero-lead">Làm video review phim, kể chuyện tranh, lồng tiếng Việt và dựng video sản phẩm. Xuất tệp MP4 ngay trên máy tính của bạn.</p>
        ${downloads(true)}
        <p class="hero-spec">Windows 10 và 11, 64 bit · Miễn phí tải về</p>
      </div>
    </bizora-hero-ambient>
  </section>
  ${discovery('vi','../')}
  <section class="container topics" id="install">
    <h2>Cài đặt và sử dụng</h2>
    <div class="reading">
      <h3>Nên tải phiên bản nào?</h3>
      <p>Trên Windows 10 hoặc 11 bản 64 bit, mở <a href="${store}">Microsoft Store</a> và kiểm tra mã ứng dụng 9P2STG6ZR2KM. Bạn cũng có thể tải bộ cài trực tiếp và đối chiếu <a href="../#verify">mã SHA-256 của phiên bản mới nhất</a> trước khi chạy.</p>
      <h3>Chi phí tạo video được tính thế nào?</h3>
      <p>Bạn có thể tải ứng dụng miễn phí. Các tác vụ AI trên đám mây cần kết nối mạng và có thể dùng credit. Hãy xem mức tiêu hao trong ứng dụng trước khi chạy và đối chiếu <a href="../#pricing">bảng giá credit</a> khi cần nạp thêm.</p>
      <h3>Video được lưu ở đâu?</h3>
      <p>Dự án và tệp MP4 đã xuất nằm trên máy tính của bạn. Các tính năng AI trực tuyến gửi dữ liệu cần thiết đến dịch vụ xử lý khi bạn sử dụng. Xem <a href="../privacy/">chính sách quyền riêng tư</a> để biết thêm chi tiết.</p>
      <a href="../#showcase">Xem video mẫu trên trang tiếng Anh</a>
    </div>
  </section>`;
}

function article(page, lang, root) {
  const vi = lang === 'vi';
  const guide = guides.includes(page);
  const [,title,description,...steps] = page[lang];
  const preview = previews.find(p => p.id === page.id);
  const related = guide ? features.filter(x => page.related.includes(x.id)) : guides;
  const previewPath = root + preview.poster.replace(/^\.\//, '');
  return `<article class="container story">
    <div class="story-hero">
      <div>
        <a class="back-link" href="${root}${path(null,lang)}#${guide ? 'learn' : 'features'}">${guide ? (vi ? 'Hướng dẫn dựng video' : 'Video editing guides') : 'Bizora Video Studio'}</a>
        <h1>${escape(title)}</h1>
        <p>${escape(description)}</p>
        ${guide ? '' : downloads(vi)}
      </div>
      <a href="${previewPath}" aria-label="${vi ? 'Mở ảnh giao diện đầy đủ' : 'Open full interface screenshot'}">
        <img alt="${vi ? 'Giao diện' : 'Bizora workspace for'} ${escape(title)}" src="${previewPath}" width="${preview.width}" height="${preview.height}" fetchpriority="high">
      </a>
    </div>
    <div class="reading">
      ${steps.map(([h,p])=>`<h2>${escape(h)}</h2>\n      <p>${escape(p)}</p>`).join('\n      ')}
      <h2>${vi ? 'Đọc tiếp' : 'Related reading'}</h2>
      ${related.map(p=>`<a href="${root}${path(p,lang)}">${escape(p[lang][1])}</a>`).join('\n      ')}
      ${guide ? downloads(vi) : ''}
    </div>
  </article>`;
}


function generate(page, lang) {
  const vi = lang === 'vi';
  const other = vi ? 'en' : 'vi';
  const dir = path(page,lang);
  if (urls.has(dir)) throw Error('Duplicate page ' + dir);
  urls.add(dir);
  const root = '../'.repeat(dir.split('/').length - 1);
  const base = root + path(null,lang);
  const url = origin + dir;
  const title = page ? page[lang][1] : 'Phần mềm tạo video AI cho Windows';
  const description = page ? page[lang][2] : 'Tải Bizora Video Studio cho Windows 10 và 11. Tạo video review phim, truyện tranh, dịch và lồng tiếng Việt, làm video affiliate, phim hoạt hình và nhạc AI.';
  const fullTitle = escape(title + ' | Bizora Video Studio');
  const guide = guides.includes(page);
  const image = origin + 'assets/og-cover.jpg';
  const data = page ? {
    '@context':'https://schema.org', '@type':guide ? 'TechArticle' : 'WebPage',
    name:title, headline:title, description, url, inLanguage:lang,
    image: new URL(previews.find(p=>p.id===page.id).poster,origin).href,
    about:{'@type':'SoftwareApplication', name:'Bizora Video Studio',url:origin+path(null,lang)},
    publisher:{'@type':'Organization',name:'Bizora',url:origin}
  } : {
    ...JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]),
    url, description
  };
  if (!page) data.offers.description = 'Tải về miễn phí. Có thể mua thêm credit AI.';
  output(dir+'index.html', `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fullTitle}</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="en" href="${origin}${path(page,'en')}">
  <link rel="alternate" hreflang="vi" href="${origin}${path(page,'vi')}">
  <link rel="alternate" hreflang="x-default" href="${origin}${path(page,'en')}">
  <meta property="og:type" content="${guide ? 'article' : 'website'}">
  <meta property="og:locale" content="${vi ? 'vi_VN' : 'en_US'}">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${root}assets/logo.svg" type="image/svg+xml">
  ${page ? '' : '<link rel="preload" href="../assets/videos/hero-ambient-poster.webp" as="image" fetchpriority="high">'}
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&amp;family=Manrope:wght@400;600;700;800&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${root}styles.css?v=20261218a">
  <link rel="stylesheet" href="${root}discover.css?v=1">
  <script type="application/ld+json">${JSON.stringify(data,null,2).replaceAll('<','\\u003c')}</script>
  <script defer src="${root}app.js?v=20261218b"></script>
</head>
<body>
  <a class="skip-link" href="#main-content">${vi ? 'Đến nội dung chính' : 'Skip to content'}</a>
  <div class="noir-bg" aria-hidden="true"><div class="noir-wash"></div><div class="noir-grid"></div></div>
  <div class="nav-sentinel" id="nav-sentinel" aria-hidden="true"></div>
  <header class="topbar">
    <nav class="pill-nav" aria-label="${vi ? 'Điều hướng' : 'Main navigation'}">
      <a class="brand" aria-label="Bizora Video Studio" href="${base}"><img class="brand-logo" src="${root}assets/logo.svg" width="24" height="24" alt=""><span class="brand-text"><span class="brand-name">Bizora</span><span class="brand-sub">Studio</span></span></a>
      <div class="pill-links">
        <a href="${base}#features">${vi ? 'Tính năng' : 'Features'}</a>
        <a href="${base}#learn">${vi ? 'Hướng dẫn' : 'Guides'}</a>
        <a href="${base}#install">${vi ? 'Cài đặt' : 'Install'}</a>
        <a href="${root}#pricing">${vi ? 'Bảng giá' : 'Pricing'}</a>
      </div>
      <div class="pill-actions">
        <a class="locale-link" lang="${other}" hreflang="${other}" href="${root}${path(page,other)}" aria-label="${vi?'English':'Tiếng Việt'}">${other.toUpperCase()}</a>
        <a class="btn-pill-rim" href="${store}"><span class="pill-rim-ring" aria-hidden="true"></span><span class="pill-rim-core" aria-hidden="true"></span><span class="pill-rim-label"><bizora-icon name="microsoft" size="13"></bizora-icon>Microsoft Store</span></a>
      </div>
    </nav>
  </header>
  <main id="main-content" class="site-main">
    ${page ? article(page,lang,root) : vietnameseHome()}
  </main>
  <footer class="container topic-footer">
    <a href="${base}">Bizora Video Studio</a>
    <a href="${base}#features">${vi ? 'Tính năng' : 'Features'}</a>
    <a href="${base}#learn">${vi ? 'Hướng dẫn' : 'Guides'}</a>
    <a href="${root}privacy/">${vi ? 'Quyền riêng tư' : 'Privacy'}</a>
    <a href="${root}terms/">${vi ? 'Điều khoản' : 'Terms'}</a>
    <a href="${root}refund/">${vi ? 'Hoàn tiền' : 'Refunds'}</a>
    <a href="${root}data-deletion/">${vi ? 'Xóa dữ liệu' : 'Data deletion'}</a>
  </footer>
</body>
</html>
`);
}

const slot = /<!-- discovery:start -->[\s\S]*?<!-- discovery:end -->/;
if (!slot.test(home)) throw Error('Missing English homepage discovery section');
output('index.html', home.replace(slot,`<!-- discovery:start -->\n    ${discovery('en','./')}\n    <!-- discovery:end -->`));
generate(null,'vi');
for (const page of pages) for (const lang of ['vi','en']) generate(page,lang);
output('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Array.from(urls,dir=>`  <url><loc>${origin}${dir}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`${urls.size} sitemap URLs`);
