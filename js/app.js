/* ============================================================
   Mirjagonj Model High School — app.js
   Shared: hardcoded users, session, header/footer, drawer,
   login, logout, dashboard guard, forms. TESTING ONLY.
   ============================================================ */

/* ---------------- Hardcoded users ---------------- */
const USERS = [
  { id: "1001", pass: "1234",     name: "Rahim Islam", role: "Student", info: "Class 10, Roll 5" },
  { id: "1002", pass: "1234",     name: "Mim Akter",   role: "Student", info: "Class 9, Roll 2"  },
  { id: "2001", pass: "admin123", name: "Kamal Sir",   role: "Teacher", info: "Subject: Bangla"  },
  { id: "9999", pass: "admin999", name: "Head Admin",  role: "Admin",   info: "Administrator"    }
];

/* ---------------- Session (localStorage) ---------------- */
function getSession() {
  try { return JSON.parse(localStorage.getItem("mmhs_user") || "null"); }
  catch (e) { return null; }
}
function setSession(u) { localStorage.setItem("mmhs_user", JSON.stringify(u)); }
function clearSession() { localStorage.removeItem("mmhs_user"); }
function pageOf(href) { return href === "index.html" ? "home" : href.replace(".html", ""); }

/* ---------------- Navigation data ---------------- */
const NAV_LINKS = [
  { href: "index.html",     label: "Home",         emoji: "🏠" },
  { href: "notice.html",    label: "Notice Board", emoji: "📢" },
  { href: "teachers.html",  label: "Teachers",     emoji: "👩‍🏫" },
  { href: "classes.html",   label: "Classes",      emoji: "📚" },
  { href: "results.html",   label: "Results",      emoji: "🏆" },
  { href: "admission.html", label: "Admission",    emoji: "📝" },
  { href: "contact.html",   label: "Contact",      emoji: "📞" },
  { href: "login.html",     label: "Login",        emoji: "🔐" },
  { href: "dashboard.html", label: "Dashboard",    emoji: "📊" }
];

const BOTTOM_NAV = [
  { href: "index.html", label: "Home",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>' },
  { href: "notice.html", label: "Notice",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l6 5V5l-6 5H4z"/><path d="M18 8a5 5 0 0 1 0 8"/></svg>' },
  { href: "login.html", label: "Login",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>' },
  { href: "dashboard.html", label: "Dashboard",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>' }
];

/* ---------------- Header / footer templates ---------------- */
function headerHTML() {
  const page = document.body.dataset.page || "";
  const desk = NAV_LINKS.map(function (l) {
    return '<a href="' + l.href + '" class="' + (page === pageOf(l.href) ? "active" : "") + '">' + l.label + "</a>";
  }).join("");
  const drawer = NAV_LINKS.map(function (l) {
    return '<a class="d-link' + (page === pageOf(l.href) ? " active" : "") + '" href="' + l.href + '"><span class="d-emoji">' + l.emoji + "</span> " + l.label + "</a>";
  }).join("");
  return '' +
    '<header class="topbar"><div class="container topbar-inner">' +
    '<a href="index.html" class="brand"><span class="brand-logo">MMHS</span>' +
    "<span><span class=\"brand-name\">Mirjagonj Model High School</span><br />" +
    '<span class="brand-tag">Porashona, Adorsho, Agami</span></span></a>' +
    '<button class="hamburger" id="hamburgerBtn" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '<nav class="desk-nav">' + desk + "</nav>" +
    "</div></header>" +
    '<div class="drawer-backdrop" id="drawerBackdrop"></div>' +
    '<nav class="drawer" id="drawer" aria-label="Mobile menu">' +
    '<div class="drawer-head"><span class="drawer-title">📋 Menu</span>' +
    '<button class="drawer-close" id="drawerClose" aria-label="Close menu">✕</button></div>' +
    drawer +
    "</nav>";
}

function bottomNavHTML() {
  const page = document.body.dataset.page || "";
  return '<nav class="bottom-nav" aria-label="Bottom navigation">' +
    BOTTOM_NAV.map(function (n) {
      return '<a href="' + n.href + '" class="' + (page === pageOf(n.href) ? "active" : "") + '">' + n.icon + n.label + "</a>";
    }).join("") +
    "</nav>";
}

function footerHTML() {
  return '' +
    '<footer class="footer"><div class="container"><div class="footer-grid">' +
    '<div class="f-block"><h4>🏫 Mirjagonj Model High School</h4>' +
    "<p>Est. 1985 • Porashona, Adorsho, Agami</p>" +
    '<p>📍 Mirjagonj, Barisal, Bangladesh</p>' +
    '<p>📞 <a href="tel:01700000000">01700-000000</a></p>' +
    '<p>✉️ <a href="mailto:info@mirjagonj.edu.bd">info@mirjagonj.edu.bd</a></p></div>' +
    '<div class="f-block"><h4>Quick Links</h4><ul>' +
    '<li><a href="index.html">Home</a></li>' +
    '<li><a href="notice.html">Notice Board</a></li>' +
    '<li><a href="teachers.html">Teachers</a></li>' +
    '<li><a href="classes.html">Classes &amp; Routine</a></li>' +
    '<li><a href="results.html">Results</a></li>' +
    '<li><a href="admission.html">Admission</a></li>' +
    '<li><a href="contact.html">Contact</a></li>' +
    "</ul></div>" +
    '<div class="f-block"><h4>Info</h4><ul>' +
    '<li><a href="login.html">Student Login</a></li>' +
    '<li><a href="dashboard.html">Dashboard</a></li>' +
    "<li>Students: 1250+</li><li>Teachers: 32</li><li>Established: 1985</li>" +
    "</ul></div>" +
    '<div class="f-block"><h4>Find Us</h4>' +
    '<div class="map-placeholder">🗺️ Map Placeholder<br /><span>Mirjagonj, Barisal</span></div></div>' +
    "</div>" +
    '<div class="footer-bottom">© 2026 Mirjagonj Model High School — Testing only, not a real institution website.</div>' +
    "</div></footer>" + bottomNavHTML();
}

/* ---------------- Chrome render + drawer ---------------- */
function renderChrome() {
  var h = document.getElementById("site-header");
  var f = document.getElementById("site-footer");
  if (h) h.innerHTML = headerHTML();
  if (f) f.innerHTML = footerHTML();
  wireDrawer();
}

function wireDrawer() {
  var btn = document.getElementById("hamburgerBtn");
  var drawer = document.getElementById("drawer");
  var backdrop = document.getElementById("drawerBackdrop");
  var closeBtn = document.getElementById("drawerClose");
  if (!btn || !drawer || !backdrop || !closeBtn) return;

  function open() {
    drawer.classList.add("open");
    backdrop.classList.add("open");
    btn.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
  }
  function close() {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }
  btn.addEventListener("click", function () {
    drawer.classList.contains("open") ? close() : open();
  });
  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);
}

/* ---------------- Login ---------------- */
function wireLogin() {
  var form = document.getElementById("loginForm");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var id = document.getElementById("loginId").value.trim();
    var pass = document.getElementById("loginPass").value;
    var errEl = document.getElementById("loginError");

    /* users.js er findSchoolUser use kore, na thakle fallback USERS */
    var user = null;
    if (typeof findSchoolUser === "function") {
      user = findSchoolUser(id, pass);
      if (user) {
        user = { id: user.id, pass: user.password, name: user.name, role: user.role, info: user.display };
      }
    }
    if (!user) {
      for (var i = 0; i < USERS.length; i++) {
        if (USERS[i].id === id && USERS[i].pass === pass) { user = USERS[i]; break; }
      }
    }

    if (!user) {
      errEl.textContent = "ID ba Password vul hoise";
      errEl.classList.add("show");
      return;
    }
    errEl.classList.remove("show");
    setSession(user);
    window.location.href = "dashboard.html";
  });
}

/* ---------------- Logout ---------------- */
function wireLogout() {
  var btn = document.getElementById("logoutBtn");
  if (!btn) return;
  btn.addEventListener("click", function () {
    clearSession();
    window.location.href = "login.html";
  });
}

/* ---------------- Page init ---------------- */
function initPage() {
  var page = document.body.dataset.page || "";
  var user = getSession();

  if (page === "dashboard" && !user) { window.location.href = "login.html"; return; }
  if (page === "login" && user) { window.location.href = "dashboard.html"; return; }

  renderChrome();
  wireLogin();
  wireLogout();

  /* Dashboard: welcome + date */
  if (page === "dashboard" && user) {
    var w = document.getElementById("welcomeName");
    if (w) w.textContent = user.name;
    var info = document.getElementById("welcomeInfo");
    if (info) info.textContent = user.role + " • " + user.info;
    var d = document.getElementById("todayDate");
    if (d) {
      d.textContent = new Date().toLocaleDateString("en-GB", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      });
    }
  }

  /* Admission form */
  var admForm = document.getElementById("admissionForm");
  if (admForm) {
    admForm.addEventListener("submit", function (e) {
      e.preventDefault();
      admForm.reset();
      var ok = document.getElementById("admissionSuccess");
      if (ok) ok.classList.add("show");
    });
  }

  /* Contact form */
  var conForm = document.getElementById("contactForm");
  if (conForm) {
    conForm.addEventListener("submit", function (e) {
      e.preventDefault();
      conForm.reset();
      var ok = document.getElementById("contactSuccess");
      if (ok) ok.classList.add("show");
    });
  }
}

document.addEventListener("DOMContentLoaded", initPage);
