/* ==========================================================================
   A.L Capital Sublimación — comportamiento común
   - Menú responsive accesible
   - Año automático del pie de página
   - Enlaces y número visible de WhatsApp/teléfono a partir de js/config.js
   - Enlaces de Instagram a partir de js/config.js
   - Animaciones de aparición suaves (respetan prefers-reduced-motion)
   ========================================================================== */

(function () {
  "use strict";

  var PLACEHOLDER = "[COMPLETAR]";
  var DEFAULT_WA_MESSAGE = "Hola, quiero hacer un pedido personalizado.";

  /* ------------------------------------------------------------------------
     Utilidades de configuración
     ------------------------------------------------------------------------ */
  function getWhatsAppNumber() {
    return typeof WHATSAPP === "string" ? WHATSAPP.trim() : "";
  }

  function getWhatsAppDisplay() {
    var display = typeof WHATSAPP_DISPLAY === "string" ? WHATSAPP_DISPLAY.trim() : "";
    return display || getWhatsAppNumber();
  }

  function buildWhatsAppUrl(message) {
    var text = typeof message === "string" && message.trim() ? message.trim() : DEFAULT_WA_MESSAGE;
    return "https://wa.me/" + getWhatsAppNumber() + "?text=" + encodeURIComponent(text);
  }

  function buildTelUrl() {
    return "tel:+" + getWhatsAppNumber().replace(/\D/g, "");
  }

  function resolveSocialUrl(rawValue, baseUrl, keepAt) {
    var raw = typeof rawValue === "string" ? rawValue.trim() : "";
    if (!raw || raw === PLACEHOLDER) {
      return "";
    }
    if (/^https?:\/\//i.test(raw)) {
      return raw;
    }
    var handle = raw.replace(/^@+/, "");
    return baseUrl.replace(/\/+$/, "") + "/" + (keepAt ? "@" : "") + handle;
  }

  function getInstagramUrl() {
    var raw = typeof INSTAGRAM === "string" ? INSTAGRAM : "";
    return resolveSocialUrl(raw, "https://www.instagram.com", false);
  }

  function getTikTokUrl() {
    var raw = typeof TIKTOK === "string" ? TIKTOK : "";
    return resolveSocialUrl(raw, "https://www.tiktok.com", true);
  }

  function getSocialHandle(url) {
    if (!url) {
      return "";
    }
    try {
      var parsed = new URL(url, window.location.href);
      var first = parsed.pathname.split("/").filter(Boolean)[0] || "";
      first = decodeURIComponent(first);
      if (!first) {
        return "";
      }
      return first.charAt(0) === "@" ? first : "@" + first;
    } catch (error) {
      return "";
    }
  }

  /* ------------------------------------------------------------------------
     Enlaces de WhatsApp, número visible y enlaces telefónicos
     ------------------------------------------------------------------------ */
  function initWhatsAppLinks() {
    var links = document.querySelectorAll("[data-wa]");
    Array.prototype.forEach.call(links, function (link) {
      var message = link.getAttribute("data-wa-message") || DEFAULT_WA_MESSAGE;
      link.setAttribute("href", buildWhatsAppUrl(message));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });

    var displays = document.querySelectorAll("[data-whatsapp-display]");
    Array.prototype.forEach.call(displays, function (el) {
      el.textContent = getWhatsAppDisplay();
    });

    var telLinks = document.querySelectorAll("[data-tel]");
    Array.prototype.forEach.call(telLinks, function (link) {
      link.setAttribute("href", buildTelUrl());
    });
  }

  /* ------------------------------------------------------------------------
     Enlaces de redes sociales (Instagram y TikTok)
     ------------------------------------------------------------------------ */
  function initSocialNetwork(name, url) {
    var handle = getSocialHandle(url);

    var links = document.querySelectorAll("[data-" + name + "-link]");
    Array.prototype.forEach.call(links, function (link) {
      if (url) {
        link.setAttribute("href", url);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        link.hidden = false;
      } else {
        link.hidden = true;
        link.removeAttribute("href");
      }
    });

    var handles = document.querySelectorAll("[data-" + name + "-handle]");
    Array.prototype.forEach.call(handles, function (el) {
      el.textContent = handle ? "· " + handle : "";
    });

    var plainHandles = document.querySelectorAll("[data-" + name + "-handle-plain]");
    Array.prototype.forEach.call(plainHandles, function (el) {
      if (handle) {
        el.textContent = handle;
      }
    });

    var fallbacks = document.querySelectorAll("[data-" + name + "-fallback]");
    Array.prototype.forEach.call(fallbacks, function (el) {
      el.hidden = Boolean(url);
    });
  }

  function initSocialLinks() {
    initSocialNetwork("instagram", getInstagramUrl());
    initSocialNetwork("tiktok", getTikTokUrl());
  }

  /* ------------------------------------------------------------------------
     Menú responsive
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav-principal");

    if (!header || !toggle || !nav) {
      return;
    }

    var desktopQuery = window.matchMedia("(min-width: 960px)");

    function isOpen() {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    function setMenu(open, returnFocus) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      nav.classList.toggle("is-open", open);
      header.classList.toggle("is-menu-open", open);

      if (!open && returnFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      setMenu(!isOpen(), false);
    });

    nav.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (link && isOpen() && !desktopQuery.matches) {
        setMenu(false, false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        setMenu(false, true);
      }
    });

    document.addEventListener("click", function (event) {
      if (isOpen() && !header.contains(event.target)) {
        setMenu(false, false);
      }
    });

    function handleBreakpoint(event) {
      if (event.matches && isOpen()) {
        setMenu(false, false);
      }
    }

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleBreakpoint);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleBreakpoint);
    }
  }

  /* ------------------------------------------------------------------------
     Sombra de la cabecera al hacer scroll
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) {
      return;
    }

    var ticking = false;

    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );

    update();
  }

  /* ------------------------------------------------------------------------
     Año automático del pie de página
     ------------------------------------------------------------------------ */
  function initYear() {
    var year = String(new Date().getFullYear());
    var slots = document.querySelectorAll("[data-year]");
    Array.prototype.forEach.call(slots, function (slot) {
      slot.textContent = year;
    });
  }

  /* ------------------------------------------------------------------------
     Animación de aparición al hacer scroll
     ------------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) {
      return;
    }

    var reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
    );

    Array.prototype.forEach.call(items, function (item) {
      observer.observe(item);
    });
  }

  /* ------------------------------------------------------------------------
     API compartida con los scripts de cada página
     ------------------------------------------------------------------------ */
  window.ALCapital = {
    buildWhatsAppUrl: buildWhatsAppUrl,
    buildTelUrl: buildTelUrl,
    getWhatsAppNumber: getWhatsAppNumber,
    getWhatsAppDisplay: getWhatsAppDisplay,
    getInstagramUrl: getInstagramUrl,
    getInstagramHandle: getSocialHandle,
    getTikTokUrl: getTikTokUrl,
    getTikTokHandle: getSocialHandle
  };

  function init() {
    initNavigation();
    initHeaderScroll();
    initYear();
    initWhatsAppLinks();
    initSocialLinks();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
