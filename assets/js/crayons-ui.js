/* ==========================================================================
   CRAYONS UI — Zero-Dependency Interactive Runtime (plotkai.in)
   Handles sticky header elevation, accessible mobile navigation, scroll reveal,
   practice tab switcher, and category/tag filtering.
   ========================================================================== */
(function () {
  'use strict';

  function initHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;
    function syncHeader() {
      header.setAttribute('data-cr-scrolled', window.scrollY > 12 ? 'true' : 'false');
    }
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  function initMobileNav() {
    var btn = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    var lines = document.querySelectorAll('.hamburger-line');

    function closeMenu() {
      if (!menu || menu.classList.contains('hidden')) return;
      menu.classList.add('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (lines.length >= 3) {
        lines[0].classList.remove('rotate-45', 'translate-y-2');
        lines[1].classList.remove('opacity-0');
        lines[2].classList.remove('-rotate-45', '-translate-y-2', 'w-6');
      }
      document.querySelectorAll('.mobile-submenu').forEach(function (sub) {
        sub.classList.remove('mobile-submenu-open');
        sub.style.maxHeight = null;
        sub.style.opacity = '0';
      });
      document.querySelectorAll('.mobile-chevron').forEach(function (chev) {
        chev.classList.remove('rotate-180');
      });
    }

    if (btn && menu) {
      btn.addEventListener('click', function () {
        var isHidden = menu.classList.contains('hidden');
        if (isHidden) {
          menu.classList.remove('hidden');
          btn.setAttribute('aria-expanded', 'true');
          if (lines.length >= 3) {
            lines[0].classList.add('rotate-45', 'translate-y-2');
            lines[1].classList.add('opacity-0');
            lines[2].classList.add('-rotate-45', '-translate-y-2', 'w-6');
          }
        } else {
          closeMenu();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
      });
    }

    document.querySelectorAll('.mobile-dropdown-btn').forEach(function (dropdownBtn) {
      dropdownBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var container = dropdownBtn.closest('.mobile-dropdown-container');
        if (!container) return;
        var submenu = container.querySelector('.mobile-submenu');
        var chevron = dropdownBtn.querySelector('.mobile-chevron');
        if (!submenu) return;
        var isOpen = submenu.classList.contains('mobile-submenu-open');

        document.querySelectorAll('.mobile-submenu').forEach(function (sub) {
          sub.classList.remove('mobile-submenu-open');
          sub.style.maxHeight = null;
          sub.style.opacity = '0';
        });
        document.querySelectorAll('.mobile-chevron').forEach(function (chev) {
          chev.classList.remove('rotate-180');
        });

        if (!isOpen) {
          submenu.classList.add('mobile-submenu-open');
          submenu.style.maxHeight = submenu.scrollHeight + 'px';
          submenu.style.opacity = '1';
          if (chevron) chevron.classList.add('rotate-180');
        }
      });
    });
  }

  function initReveal() {
    var revealEls = Array.from(document.querySelectorAll('.reveal, .cr-reveal'));
    if (!revealEls.length) return;

    function revealInView() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var docHeight = document.documentElement.scrollHeight;
      var atBottom = (window.scrollY + vh) >= (docHeight - 60);

      revealEls.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        var rect = el.getBoundingClientRect();
        if (atBottom || rect.top <= vh + 140) {
          el.classList.add('is-visible');
        }
      });
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: '200px 0px 140px 0px' });

      revealEls.forEach(function (el) { observer.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    revealInView();
    window.addEventListener('scroll', revealInView, { passive: true });
    window.addEventListener('resize', revealInView, { passive: true });
    window.addEventListener('hashchange', revealInView, { passive: true });
  }

  function initTabs() {
    document.querySelectorAll('[data-cr-tabs]').forEach(function (root) {
      var tabs = Array.from(root.querySelectorAll('[data-cr-tab]'));
      var panels = Array.from(root.querySelectorAll('[data-cr-panel]'));
      if (!tabs.length || !panels.length) return;

      function activate(key) {
        tabs.forEach(function (t) {
          var isActive = t.getAttribute('data-cr-tab') === key;
          t.setAttribute('aria-selected', isActive ? 'true' : 'false');
          t.classList.toggle('is-active', isActive);
        });
        panels.forEach(function (p) {
          var isMatch = p.getAttribute('data-cr-panel') === key;
          p.classList.toggle('hidden', !isMatch);
        });
      }

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          activate(tab.getAttribute('data-cr-tab'));
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initHeader();
      initMobileNav();
      initReveal();
      initTabs();
    });
  } else {
    initHeader();
    initMobileNav();
    initReveal();
    initTabs();
  }
})();
