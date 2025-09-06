(function () {
  var nav = document.getElementById("siteNav");
  if (!nav) return;

  function updateNavScrolledState() {
    var hasScrolled = (window.scrollY || window.pageYOffset || 0) > 8;
    if (hasScrolled) {
      nav.classList.add("nav--scrolled");
    } else {
      nav.classList.remove("nav--scrolled");
    }
  }

  // Run on load and on scroll
  updateNavScrolledState();

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateNavScrolledState();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Smooth scroll for same-page anchors
  var links = Array.prototype.slice.call(document.querySelectorAll('a[href^="#"]'));
  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        var offset = target.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'));
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

  // Active link highlighting based on scroll position
  var sectionIds = ['features', 'testimonials', 'pricing', 'faq', 'contact'];
  var sectionToLink = {};
  sectionIds.forEach(function (id) {
    var section = document.getElementById(id);
    if (section) {
      var link = document.querySelector('.nav__links a[href$="#' + id + '"]');
      if (link) sectionToLink[id] = link;
    }
  });

  function setActiveLink() {
    var fromTop = (window.scrollY || window.pageYOffset) + parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) + 6;
    Object.keys(sectionToLink).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var top = el.offsetTop;
      var bottom = top + el.offsetHeight;
      var link = sectionToLink[id];
      if (fromTop >= top && fromTop < bottom) {
        link.classList.add('is-active');
      } else {
        link.classList.remove('is-active');
      }
    });
  }

  setActiveLink();
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        setActiveLink();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();


