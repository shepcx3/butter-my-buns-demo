(function () {
  document.documentElement.classList.add('js');

  // Warm fallback if a hotlinked photo fails to load
  document.querySelectorAll('.photo img').forEach(function (img) {
    function fail() { img.parentElement.classList.add('img-failed'); }
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener('error', fail);
  });

  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
      toggle.focus();
    }
  });

  // Highlight today's hours (bakery is in Eastern Time)
  var day;
  try {
    var name = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'America/Toronto' }).format(new Date());
    day = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(name);
  } catch (err) { day = new Date().getDay(); }
  var row = document.querySelector('.hours tr[data-day="' + day + '"]');
  if (row) { row.classList.add('today'); row.setAttribute('aria-current', 'date'); }

  // Scroll fade-ins
  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // Demo-only forms: validate, then show a friendly message. Nothing is sent.
  function demoForm(form, message) {
    var msg = form.querySelector('.form-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      form.querySelectorAll('[required]').forEach(function (field) {
        var ok = field.checkValidity();
        field.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !firstBad) firstBad = field;
      });
      if (firstBad) {
        msg.classList.remove('success');
        msg.textContent = 'Please fill in the highlighted fields.';
        firstBad.focus();
        return;
      }
      msg.classList.add('success');
      msg.textContent = message;
      form.reset();
    });
  }
  demoForm(document.getElementById('order-form'), 'Thanks! In the live site this sends straight to the bakery.');
  demoForm(document.getElementById('gelato-form'), "Thanks! In the live site you'd be first to hear when the gelato's ready.");

  // Don't allow past pickup dates
  var dateInput = document.getElementById('o-date');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
})();
