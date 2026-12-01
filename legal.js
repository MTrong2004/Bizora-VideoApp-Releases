(() => {
  'use strict';

  const COPY = Object.freeze({
    privacy: {
      en: {
        docTitle: 'Privacy Policy | Bizora Video Studio',
        title: 'Privacy Policy',
        lead: 'Bizora Video Studio is a Windows desktop application for AI video creation, dubbing, and publishing. This policy explains what stays on your device, what is processed when you use cloud features, and how you control your data.',
        effective: 'Effective date: December 1, 2026'
      },
      vi: {
        docTitle: 'Chính sách bảo mật | Bizora Video Studio',
        title: 'Chính sách bảo mật',
        lead: 'Bizora Video Studio là ứng dụng máy tính ưu tiên xử lý cục bộ trên Windows để dựng video review, dịch lồng tiếng, tạo video AI và lên lịch đăng kênh. Chính sách này giải thích rõ dữ liệu nào ở lại trên máy bạn, dữ liệu nào được xử lý khi đăng nhập hoặc dùng tính năng AI đám mây, và cách bạn kiểm soát dữ liệu của mình.',
        effective: 'Ngày hiệu lực: 01/12/2026'
      }
    },
    terms: {
      en: {
        docTitle: 'Terms of Service | Bizora Video Studio',
        title: 'Terms of Service',
        lead: 'These Terms of Service govern your use of the Bizora Video Studio desktop application, cloud credit services, and official website at videoai.bizora.com.vn.',
        effective: 'Effective date: December 1, 2026'
      },
      vi: {
        docTitle: 'Điều khoản dịch vụ | Bizora Video Studio',
        title: 'Điều khoản dịch vụ',
        lead: 'Điều khoản dịch vụ này quy định việc sử dụng ứng dụng máy tính Bizora Video Studio, dịch vụ Credit đám mây và trang web chính thức tại videoai.bizora.com.vn.',
        effective: 'Ngày hiệu lực: 01/12/2026'
      }
    },
    refund: {
      en: {
        docTitle: 'Credit & Refund Policy | Bizora Video Studio',
        title: 'Credit & Refund Policy',
        lead: 'This policy explains how AI Credits work in Bizora Video Studio, when held Credits are automatically returned on failed jobs, and how duplicate or undelivered PayOS transfers are resolved.',
        effective: 'Effective date: December 1, 2026'
      },
      vi: {
        docTitle: 'Chính sách Credit & Hoàn tiền | Bizora Video Studio',
        title: 'Chính sách Credit & Hoàn tiền',
        lead: 'Chính sách này giải thích cơ chế Credit trong Bizora Video Studio, tự động hoàn Credit khi tác vụ AI lỗi và cách đối soát khi giao dịch PayOS gặp sự cố.',
        effective: 'Ngày hiệu lực: 01/12/2026'
      }
    },
    deletion: {
      en: {
        docTitle: 'Data Deletion & Access Revocation | Bizora Video Studio',
        title: 'Data Deletion & Access Revocation',
        lead: 'How to disconnect linked YouTube, TikTok, and Facebook channels, revoke OAuth permissions, and request deletion of your Bizora Video Studio account data.',
        effective: 'Effective date: December 1, 2026'
      },
      vi: {
        docTitle: 'Thu hồi quyền và xóa dữ liệu | Bizora Video Studio',
        title: 'Thu hồi quyền và xóa dữ liệu',
        lead: 'Hướng dẫn ngắt kết nối kênh YouTube, TikTok, Facebook, thu hồi quyền OAuth và yêu cầu xóa dữ liệu tài khoản trên Bizora Video Studio.',
        effective: 'Ngày hiệu lực: 01/12/2026'
      }
    }
  });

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

  function applyLang(lang, updateHash = false) {
    const isVi = lang === 'vi';
    const c = isVi ? pageCopy.vi : pageCopy.en;
    document.documentElement.lang = isVi ? 'vi' : 'en';
    document.title = c.docTitle;
    if (titleEl) titleEl.textContent = c.title;
    if (leadEl) leadEl.textContent = c.lead;
    if (metaEffectiveEl) metaEffectiveEl.textContent = c.effective;

    if (btnEn) btnEn.setAttribute('aria-pressed', String(!isVi));
    if (btnVi) btnVi.setAttribute('aria-pressed', String(isVi));
    if (panelEn) panelEn.hidden = isVi;
    if (summaryEn) summaryEn.hidden = isVi;
    if (panelVi) panelVi.hidden = !isVi;
    if (summaryVi) summaryVi.hidden = !isVi;

    if (updateHash) {
      history.replaceState(null, '', isVi ? '#vi' : '#en');
    }
  }

  btnEn?.addEventListener('click', () => applyLang('en', true));
  btnVi?.addEventListener('click', () => applyLang('vi', true));

  if (window.location.hash === '#vi' || new URLSearchParams(window.location.search).get('lang') === 'vi') {
    applyLang('vi', false);
  }
})();
