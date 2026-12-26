/* ==========================================================================
   Ahmed — Frontend Portfolio
   Shared behaviour for index.html, about.html and contact.html:
   theme persistence, mobile navigation, scroll effects and form validation.
   Loaded synchronously in <head> so the saved theme applies before paint.
   ========================================================================== */

const THEME_KEY = "theme";
const THEME_COLORS = { light: "#f5f7fb", dark: "#070b17" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const MOBILE_QUERY = window.matchMedia("(min-width: 900px)");

/* --- Early boot: apply the stored theme and prepare reveal animations ----- */
function readStoredTheme() {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch (error) {
    return null;
  }
}

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

document.documentElement.dataset.theme = readStoredTheme() || getSystemTheme();

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.documentElement.classList.add("reveal-ready");
}

/* --- Theme ---------------------------------------------------------------- */
function applyTheme(theme, persist) {
  const root = document.documentElement;
  root.dataset.theme = theme;

  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* Storage can be unavailable in private or file contexts. */
    }
  }

  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    const nextTheme = theme === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", "Switch to " + nextTheme + " theme");
    toggle.setAttribute("title", "Switch to " + nextTheme + " theme");
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", THEME_COLORS[theme]);
  }
}

function initTheme() {
  applyTheme(document.documentElement.dataset.theme || "light", false);

  const toggle = document.getElementById("themeToggle");

  if (toggle) {
    toggle.addEventListener("click", function () {
      const next =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = function (event) {
    if (!readStoredTheme()) {
      applyTheme(event.matches ? "dark" : "light", false);
    }
  };

  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", onSystemChange);
  } else if (typeof media.addListener === "function") {
    media.addListener(onSystemChange);
  }

  window.addEventListener("storage", function (event) {
    if (
      event.key === THEME_KEY &&
      (event.newValue === "light" || event.newValue === "dark")
    ) {
      applyTheme(event.newValue, false);
    }
  });
}

/* --- Mobile navigation ---------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");

  if (!header || !toggle || !nav) {
    return;
  }

  const isOpen = function () {
    return toggle.getAttribute("aria-expanded") === "true";
  };

  const setMenu = function (open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.setAttribute("title", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", function () {
    setMenu(!isOpen());
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!isOpen()) {
      return;
    }

    if (!nav.contains(event.target) && !toggle.contains(event.target)) {
      setMenu(false);
    }
  });

  const onViewportChange = function (event) {
    if (event.matches) {
      setMenu(false);
    }
  };

  if (typeof MOBILE_QUERY.addEventListener === "function") {
    MOBILE_QUERY.addEventListener("change", onViewportChange);
  } else if (typeof MOBILE_QUERY.addListener === "function") {
    MOBILE_QUERY.addListener(onViewportChange);
  }

  let ticking = false;

  const updateHeader = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHeader);
      }
    },
    { passive: true }
  );

  updateHeader();
}

/* --- Scroll reveal -------------------------------------------------------- */
function initReveal() {
  if (!document.documentElement.classList.contains("reveal-ready")) {
    return;
  }

  const elements = document.querySelectorAll("[data-reveal]");

  if (!elements.length) {
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  elements.forEach(function (element) {
    observer.observe(element);
  });
}

/* --- Footer year ---------------------------------------------------------- */
function initYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = year;
  });
}

/* --- Contact form validation --------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");

  if (!form) {
    return;
  }

  const success = document.getElementById("formSuccess");
  const successText = document.getElementById("successText");
  const messageCount = document.getElementById("messageCount");

  const fields = [
    {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: function (value) {
        if (!value) {
          return "Please enter your name.";
        }
        if (value.length < 3) {
          return "Your name must be at least 3 characters long.";
        }
        return "";
      },
    },
    {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: function (value) {
        if (!value) {
          return "Please enter your email address.";
        }
        if (!EMAIL_PATTERN.test(value)) {
          return "Enter a valid email, for example name@example.com.";
        }
        return "";
      },
    },
    {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: function (value) {
        if (!value) {
          return "Please write a message before sending.";
        }
        if (value.length < 10) {
          return "Your message must be at least 10 characters long.";
        }
        return "";
      },
    },
  ];

  const validFields = fields.filter(function (field) {
    return field.input && field.error;
  });

  const updateCounter = function () {
    const message = document.getElementById("message");

    if (!message || !messageCount) {
      return;
    }

    const length = message.value.trim().length;
    messageCount.textContent = length + " / 10 min";
    messageCount.classList.toggle("is-valid", length >= 10);
  };

  const setFieldState = function (field, message) {
    field.error.textContent = message;

    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
  };

  const validateField = function (field) {
    const message = field.validate(field.input.value.trim());
    setFieldState(field, message);
    return message === "";
  };

  const validateAll = function () {
    let firstInvalid = null;

    validFields.forEach(function (field) {
      const valid = validateField(field);
      if (!valid && !firstInvalid) {
        firstInvalid = field;
      }
    });

    return firstInvalid;
  };

  const clearField = function (field) {
    field.error.textContent = "";
    field.input.removeAttribute("aria-invalid");
  };

  validFields.forEach(function (field) {
    field.input.addEventListener("blur", function () {
      validateField(field);
    });

    field.input.addEventListener("input", function () {
      updateCounter();

      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }

      if (success && !success.hidden) {
        success.hidden = true;
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstInvalid = validateAll();

    if (firstInvalid) {
      if (success) {
        success.hidden = true;
      }
      firstInvalid.input.focus();
      return;
    }

    const name = document.getElementById("name").value.trim();
    const firstName = name.split(/\s+/)[0];

    form.reset();
    validFields.forEach(clearField);
    updateCounter();

    if (success && successText) {
      successText.textContent =
        "Thanks, " +
        firstName +
        "! Your message passed validation. This is a front-end demo, so nothing was actually sent.";
      success.hidden = false;
    }
  });

  updateCounter();
}

/* --- Boot ----------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  initTheme();
  initNavigation();
  initReveal();
  initYear();
  initContactForm();
});
