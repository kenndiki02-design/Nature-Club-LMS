/* ============================================================
   KARATINA UNIVERSITY NATURE CLUB LMS — MAIN JAVASCRIPT
   ============================================================ */

'use strict';

// ── Dark Mode ──────────────────────────────────────────────
const Theme = (() => {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('#themeBtn, #themeBtnMobile, #theme-toggle');

  function apply(t) {
    root.setAttribute('data-theme', t);
    localStorage.setItem('lms-theme', t);
    document.querySelectorAll('#themeIcon, #theme-toggle i, #themeBtnMobile i')
      .forEach(icon => { icon.className = t === 'dark' ? 'fas fa-sun' : 'fas fa-moon'; });
  }

  function init() {
    const saved = localStorage.getItem('lms-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    apply(saved);
    buttons.forEach(btn => btn.addEventListener('click', () => {
      apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    }));
  }
  return { init };
})();

// ── Page Loader ────────────────────────────────────────────
const Loader = (() => {
  function hide() {
    document.querySelectorAll('#pageLoader, #page-loader, #loader, .page-loader, .loader-container')
      .forEach(el => {
        el.classList.add('hidden');
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        setTimeout(() => { el.style.visibility = 'hidden'; }, 650);
      });
  }
  return { hide };
})();

// ── Navbar ─────────────────────────────────────────────────
const Navbar = (() => {
  const navLinkSelector = '.nav-links a, .navbar-links a, .navbar-nav a, .nav-auth a, .nav-actions a, .navbar-actions a';

  function getMenuLinks(nav) {
    const links = Array.from(nav.querySelectorAll(navLinkSelector));
    if (nav.matches('header') || nav.querySelector('.nav-user')) {
      links.push(...Array.from(document.querySelectorAll('.sidebar-menu a[href], .sidebar-nav a[data-panel], .sidebar .nav-links a[data-panel]')));
    }

    const seen = new Set();
    return links.filter(link => {
      const href = link.getAttribute('href');
      const panel = link.dataset.panel;
      const key = panel ? `panel:${panel}` : href;
      if ((!href || href === '#') && !panel) return false;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function createToggle(nav) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hamburger';
    button.setAttribute('aria-label', 'Open navigation menu');
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = '<span></span><span></span><span></span>';
    let container = nav.querySelector('.mobile-menu-trigger');
    if (!container) {
      container = document.createElement('div');
      container.className = 'mobile-menu-trigger';
      (nav.querySelector(':scope > .container') || nav).appendChild(container);
    }
    container.appendChild(button);
    return button;
  }

  function init() {
    document.querySelectorAll('nav.navbar, body > header:not(.page-hero)').forEach(nav => {
      nav.classList.add('site-navbar');
      if (nav.querySelector('.nav-user')) nav.classList.add('admin-navbar');
      const links = getMenuLinks(nav);
      if (!links.length) return;

      const menu = nav.nextElementSibling?.classList.contains('mobile-menu')
        ? nav.nextElementSibling
        : document.createElement('nav');
      if (!menu.classList.contains('mobile-menu')) {
        menu.className = 'mobile-menu';
        menu.id = 'siteMobileMenu';
        menu.setAttribute('aria-label', 'Mobile navigation');
        links.forEach(source => {
          const link = source.cloneNode(true);
          link.removeAttribute('id');
          link.classList.add('mobile-link');
          ['btn', 'btn-primary', 'btn-outline', 'btn-sage', 'btn-sm', 'btn-success', 'btn-ghost', 'btn-solid', 'btn-nav']
            .forEach(className => link.classList.remove(className));
          if (source.dataset.panel) {
            link.href = `#panel-${source.dataset.panel}`;
            link.dataset.panel = source.dataset.panel;
          }
          const currentPage = new URL(source.href, location.href).pathname;
          if (currentPage === location.pathname) link.setAttribute('aria-current', 'page');
          menu.appendChild(link);
        });
        nav.insertAdjacentElement('afterend', menu);
      }

      const toggle = nav.querySelector('.hamburger, .mobile-toggle') || createToggle(nav);
      toggle.classList.add('hamburger');
      toggle.setAttribute('aria-controls', menu.id);
      toggle.setAttribute('aria-label', 'Open navigation menu');
      toggle.setAttribute('aria-expanded', String(menu.classList.contains('open')));

      const close = () => {
        toggle.classList.remove('open');
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation menu');
        document.body.style.overflow = '';
      };

      toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        toggle.classList.toggle('open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', event => {
          if (link.dataset.panel) {
            event.preventDefault();
            document.querySelector(`.sidebar [data-panel="${link.dataset.panel}"]`)?.click();
          }
          close();
        });
      });

      nav.addEventListener('click', event => {
        if (event.target.closest('a')) close();
      });

      window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 20);
      }, { passive: true });

      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.classList.contains('open')) close();
      });
    });

    document.addEventListener('click', event => {
      if (event.target.closest('.site-navbar, .mobile-menu')) return;
      const openMenus = document.querySelectorAll('.mobile-menu.open');
      if (!openMenus.length) return;
      openMenus.forEach(menu => {
        menu.classList.remove('open');
        const toggle = document.querySelector(`[aria-controls="${menu.id}"]`);
        toggle?.classList.remove('open');
        toggle?.setAttribute('aria-expanded', 'false');
        toggle?.setAttribute('aria-label', 'Open navigation menu');
      });
      document.body.style.overflow = '';
    });
  }
  return { init };
})();

// ── FAQ Accordion ──────────────────────────────────────────
const FAQ = (() => {
  function init() {
    document.querySelectorAll('.faq-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item   = trigger.closest('.faq-item');
        const isOpen = item.classList.contains('open');
        // Close all
        document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });
  }
  return { init };
})();

// ── Tabs ───────────────────────────────────────────────────
const Tabs = (() => {
  function init(scope = document) {
    scope.querySelectorAll('.tab-nav').forEach(nav => {
      nav.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const group = btn.dataset.tab;
          const parent = nav.closest('[data-tabs]') || nav.parentElement;

          nav.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
          parent.querySelector(`#${group}`)?.classList.add('active');
        });
      });
      // Activate first tab
      nav.querySelector('.tab-btn:first-child')?.click();
    });
  }
  return { init };
})();

// ── Scroll reveal ──────────────────────────────────────────
const Reveal = (() => {
  function init() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }
  return { init };
})();

// ── Toast Notifications ─────────────────────────────────────
const Toast = (() => {
  function show(msg, type = 'success') {
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
    const container = document.getElementById('toastContainer') || (() => {
      const c = document.createElement('div');
      c.className = 'toast-container'; c.id = 'toastContainer';
      document.body.appendChild(c); return c;
    })();
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<i class="fas ${icons[type] || icons.info}" style="color:${type==='success'?'#059669':type==='error'?'#dc3545':type==='warning'?'#f59e0b':'#3b82f6'};flex-shrink:0;"></i><span>${msg}</span>`;
    container.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(60px)'; t.style.transition = 'all .4s'; setTimeout(() => t.remove(), 400); }, 4000);
  }
  return { show };
})();

// ── Modal ──────────────────────────────────────────────────
const Modal = (() => {
  function open(id) {
    const m = document.getElementById(id);
    m?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close(id) {
    const m = document.getElementById(id);
    m?.classList.remove('open');
    document.body.style.overflow = '';
  }
  function init() {
    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(m => {
      m.addEventListener('click', e => { if (e.target === m) close(m.id); });
    });
    // Close buttons
    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => close(btn.dataset.modalClose));
    });
    // Open triggers
    document.querySelectorAll('[data-modal-open]').forEach(btn => {
      btn.addEventListener('click', () => open(btn.dataset.modalOpen));
    });
    // ESC key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach(m => close(m.id));
      }
    });
  }
  return { open, close, init };
})();

// ── Animated Counters ──────────────────────────────────────
const Counter = (() => {
  function animateValue(el, target, duration = 1800) {
    const start = 0;
    const startTime = performance.now();
    const step = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function init() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !e.target.dataset.counted) {
          e.target.dataset.counted = '1';
          animateValue(e.target, parseInt(e.target.dataset.target, 10));
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-target]').forEach(el => obs.observe(el));
  }
  return { init };
})();

// ── Progress Bar animation ─────────────────────────────────
const ProgressBars = (() => {
  function init() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.width || e.target.style.width;
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.progress-fill[data-width]').forEach(b => { b.style.width = '0'; obs.observe(b); });
  }
  return { init };
})();

// ── Password Toggle ────────────────────────────────────────
const PasswordToggle = (() => {
  function init() {
    document.querySelectorAll('[data-pw-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.pwToggle);
        if (!target) return;
        const isText = target.type === 'text';
        target.type = isText ? 'password' : 'text';
        btn.querySelector('i').className = isText ? 'fas fa-eye' : 'fas fa-eye-slash';
      });
    });
  }
  return { init };
})();

// ── Star Rating ────────────────────────────────────────────
const StarRating = (() => {
  function init() {
    document.querySelectorAll('.star-rating').forEach(group => {
      const stars = group.querySelectorAll('.star');
      const input = group.parentElement.querySelector('input[name="rating"]');
      stars.forEach((star, i) => {
        star.addEventListener('mouseenter', () => stars.forEach((s, j) => s.classList.toggle('active', j <= i)));
        star.addEventListener('click', () => {
          const val = i + 1;
          if (input) input.value = val;
          stars.forEach((s, j) => s.classList.toggle('selected', j < val));
        });
      });
      group.addEventListener('mouseleave', () => {
        const val = input ? parseInt(input.value, 10) || 0 : 0;
        stars.forEach((s, j) => s.classList.toggle('active', j < val));
      });
    });
  }
  return { init };
})();

// ── Smooth scroll for anchor links ─────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
}

// ── Sidebar panel switching (dashboard) ────────────────────
const SidebarNav = (() => {
  function init() {
    document.querySelectorAll('[data-panel]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const panel = link.dataset.panel;
        document.querySelectorAll('[data-panel]').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
        document.getElementById('panel-' + panel)?.classList.add('active');
      });
    });
    // Activate first
    document.querySelector('[data-panel]')?.click();
  }
  return { init };
})();

// ── Course Enrollment (demo) ────────────────────────────────
const Enrollment = (() => {
  function init() {
    document.querySelectorAll('[data-enroll]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.enroll;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enrolling...';
        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-check"></i> Enrolled!';
          btn.classList.add('btn-success');
          btn.classList.remove('btn-primary');
          Toast.show('Successfully enrolled in course!', 'success');
        }, 1200);
      });
    });
  }
  return { init };
})();

// ── INIT ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Theme.init();
  Loader.hide();
  Navbar.init();
  FAQ.init();
  Tabs.init();
  Reveal.init();
  Modal.init();
  Counter.init();
  ProgressBars.init();
  PasswordToggle.init();
  StarRating.init();
  SidebarNav.init();
  Enrollment.init();
  initSmoothScroll();
});

// Expose globals for inline usage
window.LMS = { Toast, Modal, Theme };
