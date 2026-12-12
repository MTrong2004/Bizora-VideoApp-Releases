(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ICONS = Object.freeze({
    'arrow-left': [['path', { d: 'm12 19-7-7 7-7' }], ['path', { d: 'M19 12H5' }]],
    'chevron-right': [['path', { d: 'm9 18 6-6-6-6' }]],
    calendar: [
      ['path', { d: 'M8 2v4' }],
      ['path', { d: 'M16 2v4' }],
      ['rect', { width: '18', height: '18', x: '3', y: '4', rx: '2' }],
      ['path', { d: 'M3 10h18' }]
    ],
    monitor: [
      ['rect', { width: '20', height: '14', x: '2', y: '3', rx: '2' }],
      ['path', { d: 'M8 21h8' }],
      ['path', { d: 'M12 17v4' }]
    ],
    'credit-card': [
      ['rect', { width: '20', height: '14', x: '2', y: '5', rx: '2' }],
      ['path', { d: 'M2 10h20' }]
    ],
    mail: [
      ['rect', { width: '20', height: '16', x: '2', y: '4', rx: '2' }],
      ['path', { d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' }]
    ],
    'message-circle': [
      ['path', { d: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z' }]
    ],
    'hard-drive': [
      ['line', { x1: '22', x2: '2', y1: '12', y2: '12' }],
      ['path', { d: 'M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z' }],
      ['line', { x1: '6', x2: '6.01', y1: '16', y2: '16' }],
      ['line', { x1: '10', x2: '10.01', y1: '16', y2: '16' }]
    ],
    'shield-check': [
      ['path', { d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }],
      ['path', { d: 'm9 12 2 2 4-4' }]
    ],
    cloud: [
      ['path', { d: 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z' }]
    ],
    'file-check': [
      ['path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }],
      ['path', { d: 'M14 2v4a2 2 0 0 0 2 2h4' }],
      ['path', { d: 'm9 15 2 2 4-4' }]
    ],
    coins: [
      ['circle', { cx: '8', cy: '8', r: '6' }],
      ['path', { d: 'M18.09 10.37A6 6 0 1 1 10.34 18' }],
      ['path', { d: 'M7 6h1v4' }],
      ['path', { d: 'm16.71 13.88.7.71-2.82 2.82' }]
    ],
    'shield-alert': [
      ['path', { d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }],
      ['path', { d: 'M12 8v4' }],
      ['path', { d: 'M12 16h.01' }]
    ],
    wallet: [
      ['path', { d: 'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1' }],
      ['path', { d: 'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4' }]
    ],
    'refresh-cw': [
      ['path', { d: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' }],
      ['path', { d: 'M21 3v5h-5' }],
      ['path', { d: 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' }],
      ['path', { d: 'M8 16H3v5' }]
    ],
    receipt: [
      ['path', { d: 'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z' }],
      ['path', { d: 'M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8' }],
      ['path', { d: 'M12 17.5v-11' }]
    ],
    unlink: [
      ['path', { d: 'm18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71' }],
      ['path', { d: 'm5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71' }],
      ['line', { x1: '8', x2: '8', y1: '2', y2: '5' }],
      ['line', { x1: '2', x2: '5', y1: '8', y2: '8' }],
      ['line', { x1: '16', x2: '16', y1: '19', y2: '22' }],
      ['line', { x1: '19', x2: '22', y1: '16', y2: '16' }]
    ],
    'folder-check': [
      ['path', { d: 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z' }],
      ['path', { d: 'm9 13 2 2 4-4' }]
    ],
    'trash-2': [
      ['path', { d: 'M3 6h18' }],
      ['path', { d: 'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6' }],
      ['path', { d: 'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2' }],
      ['line', { x1: '10', x2: '10', y1: '11', y2: '17' }],
      ['line', { x1: '14', x2: '14', y1: '11', y2: '17' }]
    ]
  });

  if (typeof customElements !== 'undefined' && !customElements.get('bizora-icon')) {
    class BizoraIcon extends HTMLElement {
      connectedCallback() {
        const name = this.getAttribute('name') || '';
        const size = Number(this.getAttribute('size')) || 16;
        const shapes = ICONS[name];
        if (!shapes) {
          this.replaceChildren();
          return;
        }
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', String(size));
        svg.setAttribute('height', String(size));
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '1.75');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.display = 'block';
        for (const [tag, attrs] of shapes) {
          const el = document.createElementNS(SVG_NS, tag);
          for (const [k, v] of Object.entries(attrs)) {
            el.setAttribute(k, v);
          }
          svg.appendChild(el);
        }
        this.replaceChildren(svg);
      }
    }
    customElements.define('bizora-icon', BizoraIcon);
  }

  const COPY = Object.freeze({
    privacy: {
      en: {
        docTitle: 'Privacy Policy | Bizora Video Studio',
        crumb: 'Privacy Policy',
        title: 'Privacy Policy',
        lead: 'Bizora Video Studio is a Windows desktop application for AI video creation, dubbing, and publishing. This policy explains what stays on your device, what is processed when you use cloud features, and how you control your data.',
        effective: 'Effective date: December 1, 2026'
      },
      vi: {
        docTitle: 'Chính sách bảo mật | Bizora Video Studio',
        crumb: 'Chính sách bảo mật',
        title: 'Chính sách bảo mật',
        lead: 'Bizora Video Studio là ứng dụng máy tính ưu tiên xử lý cục bộ trên Windows để dựng video review, dịch lồng tiếng, tạo video AI và lên lịch đăng kênh. Chính sách này giải thích rõ dữ liệu nào ở lại trên máy bạn, dữ liệu nào được xử lý khi đăng nhập hoặc dùng tính năng AI đám mây, và cách bạn kiểm soát dữ liệu của mình.',
        effective: 'Ngày hiệu lực: 12/12/2026'
      }
    },
    terms: {
      en: {
        docTitle: 'Terms of Service | Bizora Video Studio',
        crumb: 'Terms of Service',
        title: 'Terms of Service',
        lead: 'These Terms of Service govern your use of the Bizora Video Studio desktop application, cloud credit services, and official website at videoai.bizora.com.vn.',
        effective: 'Effective date: December 12, 2026'
      },
      vi: {
        docTitle: 'Điều khoản dịch vụ | Bizora Video Studio',
        crumb: 'Điều khoản dịch vụ',
        title: 'Điều khoản dịch vụ',
        lead: 'Điều khoản dịch vụ này quy định việc sử dụng ứng dụng máy tính Bizora Video Studio, dịch vụ Credit đám mây và trang web chính thức tại videoai.bizora.com.vn.',
        effective: 'Ngày hiệu lực: 12/12/2026'
      }
    },
    refund: {
      en: {
        docTitle: 'Credit & Refund Policy | Bizora Video Studio',
        crumb: 'Credit & Refund Policy',
        title: 'Credit & Refund Policy',
        lead: 'This policy explains how AI Credits work in Bizora Video Studio, when held Credits are automatically returned on failed jobs, and how duplicate or undelivered Creem (USD) and PayOS (VND) payments are resolved.',
        effective: 'Effective date: December 12, 2026'
      },
      vi: {
        docTitle: 'Chính sách Credit & Hoàn tiền | Bizora Video Studio',
        crumb: 'Chính sách Credit & Hoàn tiền',
        title: 'Chính sách Credit & Hoàn tiền',
        lead: 'Chính sách này giải thích cơ chế Credit trong Bizora Video Studio, tự động hoàn Credit khi tác vụ AI lỗi và cách đối soát khi giao dịch Creem (USD) hoặc PayOS (VND) gặp sự cố.',
        effective: 'Ngày hiệu lực: 12/12/2026'
      }
    },
    deletion: {
      en: {
        docTitle: 'Data Deletion & Access Revocation | Bizora Video Studio',
        crumb: 'Data Deletion',
        title: 'Data Deletion & Access Revocation',
        lead: 'How to disconnect linked YouTube, TikTok, and Facebook channels, revoke OAuth permissions, and request deletion of your Bizora Video Studio account data.',
        effective: 'Effective date: December 1, 2026'
      },
      vi: {
        docTitle: 'Thu hồi quyền và xóa dữ liệu | Bizora Video Studio',
        crumb: 'Thu hồi quyền & Xóa dữ liệu',
        title: 'Thu hồi quyền và xóa dữ liệu',
        lead: 'Hướng dẫn ngắt kết nối kênh YouTube, TikTok, Facebook, thu hồi quyền OAuth và yêu cầu xóa dữ liệu tài khoản trên Bizora Video Studio.',
        effective: 'Ngày hiệu lực: 01/12/2026'
      }
    }
  });

  function initTopbarScrollState() {
    const topbar = document.querySelector('.topbar');
    const veil = document.querySelector('.gradient-blur');
    const sentinel = document.getElementById('nav-sentinel');
    if (!topbar) return;

    const applyState = isScrolled => {
      topbar.classList.toggle('is-scrolled', isScrolled);
      veil?.classList.toggle('is-scrolled', isScrolled);
    };

    if (sentinel && typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            applyState(!entry.isIntersecting);
          }
        },
        { threshold: 0 }
      );
      observer.observe(sentinel);
      return;
    }

    const onScroll = () => applyState(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  let tocObserver = null;

  function setActiveTocLink(panel, targetId) {
    if (!panel) return;
    const links = panel.querySelectorAll('.legal-toc a');
    for (const link of links) {
      const matches = link.getAttribute('href') === `#${targetId}`;
      if (matches) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }

  function initTocScrollSpy(activePanel) {
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }
    if (!activePanel) return;

    const sections = Array.from(activePanel.querySelectorAll('.legal-section[id]'));
    if (!sections.length) return;

    setActiveTocLink(activePanel, sections[0].id);

    for (const link of activePanel.querySelectorAll('.legal-toc a')) {
      if (link.dataset.spyBound) continue;
      link.dataset.spyBound = '1';
      link.addEventListener('click', () => {
        const href = link.getAttribute('href') || '';
        if (href.startsWith('#')) {
          setActiveTocLink(activePanel, href.slice(1));
        }
      });
    }

    if (typeof IntersectionObserver === 'undefined') return;

    const visibleIds = new Set();
    tocObserver = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }
        const firstVisible = sections.find(sec => visibleIds.has(sec.id));
        if (firstVisible) {
          setActiveTocLink(activePanel, firstVisible.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
    );

    for (const sec of sections) {
      tocObserver.observe(sec);
    }
  }

  initTopbarScrollState();

  const pageKind = document.body.dataset.legalPage || 'privacy';
  const pageCopy = COPY[pageKind];
  if (!pageCopy) return;

  const btnEn = document.getElementById('btn-lang-en');
  const btnVi = document.getElementById('btn-lang-vi');
  const panelEn = document.getElementById('policy-en');
  const panelVi = document.getElementById('policy-vi');
  const summaryEn = document.getElementById('summary-en');
  const summaryVi = document.getElementById('summary-vi');
  const titleEl = document.getElementById('legal-title');
  const leadEl = document.getElementById('legal-lead-text');
  const metaEffectiveEl = document.getElementById('meta-effective');
  const crumbCurrentEl = document.getElementById('legal-crumb-current');

  function applyLang(lang, updateHash = false) {
    const isVi = lang === 'vi';
    const c = isVi ? pageCopy.vi : pageCopy.en;
    document.documentElement.lang = isVi ? 'vi' : 'en';
    document.title = c.docTitle;
    if (titleEl) titleEl.textContent = c.title;
    if (leadEl) leadEl.textContent = c.lead;
    if (metaEffectiveEl) metaEffectiveEl.textContent = c.effective;
    if (crumbCurrentEl) crumbCurrentEl.textContent = c.crumb;

    if (btnEn) btnEn.setAttribute('aria-pressed', String(!isVi));
    if (btnVi) btnVi.setAttribute('aria-pressed', String(isVi));
    if (panelEn) panelEn.hidden = isVi;
    if (summaryEn) summaryEn.hidden = isVi;
    if (panelVi) panelVi.hidden = !isVi;
    if (summaryVi) summaryVi.hidden = !isVi;

    initTocScrollSpy(isVi ? panelVi : panelEn);

    if (updateHash) {
      history.replaceState(null, '', isVi ? '#vi' : '#en');
    }
  }

  btnEn?.addEventListener('click', () => applyLang('en', true));
  btnVi?.addEventListener('click', () => applyLang('vi', true));

  const startVi =
    window.location.hash === '#vi' ||
    new URLSearchParams(window.location.search).get('lang') === 'vi';
  applyLang(startVi ? 'vi' : 'en', false);
})();
