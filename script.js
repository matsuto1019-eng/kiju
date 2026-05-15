/* ============================================
   帰樹(kiju)サイト JavaScript
   - スクロール時のフェードインアニメーション
   - Intersection Observer API を使用
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ===== フェードインアニメーション =====
  const fadeTargets = document.querySelectorAll(
    '.section-label, .section-title, .concept-lead, .value-card, ' +
    '.series-lead, .product-card, .business-lead, .business-point, ' +
    '.spec-table-wrap, .spec-note, .faq-item, .contact-lead, ' +
    '.contact-form, .footer-logo, .footer-tagline, .footer-copy'
  );

  // 初期状態:透明・少し下にずらす
  fadeTargets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 1s ease, transform 1s ease';
  });

  // 画面に入ったら表示
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  fadeTargets.forEach((el) => observer.observe(el));

  // ===== ヒーロー初期表示アニメーション =====
  const heroTitle = document.querySelector('.hero-title');
  const heroSub = document.querySelector('.hero-sub');

  if (heroTitle && heroSub) {
    heroTitle.style.opacity = '0';
    heroTitle.style.transform = 'translateY(20px)';
    heroTitle.style.transition = 'opacity 1.6s ease, transform 1.6s ease';

    heroSub.style.opacity = '0';
    heroSub.style.transform = 'translateY(20px)';
    heroSub.style.transition = 'opacity 1.6s ease 0.4s, transform 1.6s ease 0.4s';

    window.requestAnimationFrame(() => {
      setTimeout(() => {
        heroTitle.style.opacity = '1';
        heroTitle.style.transform = 'translateY(0)';
        heroSub.style.opacity = '1';
        heroSub.style.transform = 'translateY(0)';
      }, 200);
    });
  }

  // ===== ヘッダーのスクロール時の薄影 =====
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 20px rgba(46, 58, 38, 0.06)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }

  // ===== ナビゲーションのスムーススクロール補正(固定ヘッダー分のオフセット) =====
  const navLinks = document.querySelectorAll('.nav a, .logo');
  navLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      }
    });
  });

});