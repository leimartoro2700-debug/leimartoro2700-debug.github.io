/* ==========================================================================
   A.L Capital Sublimación — Catálogo
   Carga data/products.json, agrupa por categoría, permite filtrar y arma
   el enlace de WhatsApp de cada producto:
   https://wa.me/WHATSAPP?text=Hola, quiero pedir: <producto>
   ========================================================================== */

(function () {
  "use strict";

  var API = window.ALCapitalProducts;
  var filtersEl = document.getElementById("catalogo-filtros");
  var groupsEl = document.getElementById("catalogo-grupos");
  var statusEl = document.getElementById("catalogo-estado");
  var resultEl = document.getElementById("catalogo-resultado");

  if (!API || !filtersEl || !groupsEl || !statusEl || !resultEl) {
    return;
  }

  var allProducts = [];
  var groups = [];
  var groupsBySlug = new Map();
  var activeFilter = "all";

  function productWord(count) {
    return count === 1 ? "producto" : "productos";
  }

  function setStatusPanel(content) {
    statusEl.replaceChildren();
    if (Array.isArray(content)) {
      content.forEach(function (node) {
        statusEl.appendChild(node);
      });
    } else if (content) {
      statusEl.appendChild(content);
    }
  }

  function showLoading() {
    statusEl.hidden = false;
    statusEl.className = "catalog__status state-panel";
    statusEl.removeAttribute("role");
    statusEl.setAttribute("role", "status");

    var spinner = document.createElement("span");
    spinner.className = "spinner";
    spinner.setAttribute("aria-hidden", "true");

    var text = document.createElement("p");
    text.textContent = "Cargando catálogo…";

    setStatusPanel([spinner, text]);

    filtersEl.hidden = true;
    groupsEl.hidden = true;
    groupsEl.setAttribute("aria-busy", "true");
    resultEl.textContent = "";
  }

  function showError() {
    var title = document.createElement("p");
    title.className = "state-panel__title";
    title.textContent = "No pudimos cargar el catálogo";

    var text = document.createElement("p");
    text.textContent =
      "Revisa tu conexión e inténtalo de nuevo. También puedes escribirnos por WhatsApp para consultar productos y precios.";

    var actions = document.createElement("div");
    actions.className = "state-panel__actions";

    var retry = document.createElement("button");
    retry.type = "button";
    retry.className = "btn btn--secondary";
    retry.textContent = "Reintentar";
    retry.addEventListener("click", loadCatalog);

    var whatsapp = document.createElement("a");
    whatsapp.className = "btn btn--primary";
    whatsapp.href = window.ALCapital.buildWhatsAppUrl("Hola, quiero hacer una consulta sobre el catálogo.");
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    whatsapp.innerHTML = API.iconWhatsApp;

    var whatsappText = document.createElement("span");
    whatsappText.textContent = "Escribir por WhatsApp";
    whatsapp.appendChild(whatsappText);

    actions.appendChild(retry);
    actions.appendChild(whatsapp);

    statusEl.hidden = false;
    statusEl.className = "catalog__status state-panel";
    statusEl.setAttribute("role", "alert");
    setStatusPanel([title, text, actions]);

    groupsEl.hidden = true;
    groupsEl.setAttribute("aria-busy", "false");
    filtersEl.hidden = true;
    resultEl.textContent = "";
  }

  function createFilterChip(slug, label, count, isActive) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.dataset.filter = slug;
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
    button.setAttribute("aria-label", label + ": " + count + " " + productWord(count));

    var text = document.createElement("span");
    text.className = "filter-chip__label";
    text.textContent = label;

    var countEl = document.createElement("span");
    countEl.className = "filter-chip__count";
    countEl.setAttribute("aria-hidden", "true");
    countEl.textContent = String(count);

    button.appendChild(text);
    button.appendChild(countEl);
    return button;
  }

  function renderFilters() {
    var fragment = document.createDocumentFragment();
    fragment.appendChild(createFilterChip("all", "Todos", allProducts.length, true));

    groups.forEach(function (group) {
      fragment.appendChild(createFilterChip(group.slug, group.name, group.items.length, false));
    });

    filtersEl.replaceChildren(fragment);
  }

  function renderGroups() {
    var fragment = document.createDocumentFragment();

    groups.forEach(function (group) {
      var section = document.createElement("section");
      section.className = "catalog-group";
      section.dataset.category = group.slug;
      section.hidden = true;

      var headingId = "categoria-" + group.slug;
      section.setAttribute("aria-labelledby", headingId);

      var head = document.createElement("div");
      head.className = "catalog-group__head";

      var heading = document.createElement("h2");
      heading.className = "catalog-group__title";
      heading.id = headingId;
      heading.textContent = group.name;

      var count = document.createElement("span");
      count.className = "catalog-group__count";
      count.textContent = group.items.length + " " + productWord(group.items.length);

      head.appendChild(heading);
      head.appendChild(count);

      var grid = document.createElement("div");
      grid.className = "product-grid";

      group.items.forEach(function (product) {
        grid.appendChild(API.createProductCard(product, { showCategory: false, lazy: true }));
      });

      section.appendChild(head);
      section.appendChild(grid);
      fragment.appendChild(section);
    });

    groupsEl.replaceChildren(fragment);
  }

  function getSlugFromUrl() {
    try {
      return new URLSearchParams(window.location.search).get("categoria") || "all";
    } catch (error) {
      return "all";
    }
  }

  function updateUrl(slug) {
    try {
      var url = new URL(window.location.href);
      if (slug === "all") {
        url.searchParams.delete("categoria");
      } else {
        url.searchParams.set("categoria", slug);
      }
      window.history.replaceState(null, "", url.toString());
    } catch (error) {
      /* Si el navegador bloquea history (por ejemplo, en file://), el filtro sigue funcionando. */
    }
  }

  function applyFilter(slug, options) {
    options = options || {};
    var filter = groupsBySlug.has(slug) ? slug : "all";
    activeFilter = filter;

    var chips = filtersEl.querySelectorAll(".filter-chip");
    Array.prototype.forEach.call(chips, function (chip) {
      chip.setAttribute("aria-pressed", chip.dataset.filter === filter ? "true" : "false");
    });

    var sections = groupsEl.querySelectorAll(".catalog-group");
    Array.prototype.forEach.call(sections, function (section) {
      section.hidden = filter !== "all" && section.dataset.category !== filter;
    });

    if (filter === "all") {
      resultEl.textContent =
        "Mostrando los " + allProducts.length + " productos del catálogo.";
    } else {
      var group = groupsBySlug.get(filter);
      resultEl.textContent =
        "Mostrando " + group.items.length + " " + productWord(group.items.length) + " en " + group.name + ".";
    }

    if (options.updateUrl !== false) {
      updateUrl(filter);
    }
  }

  function initCatalog(products) {
    allProducts = products;
    groups = API.groupByCategory(products);
    groupsBySlug = new Map();
    groups.forEach(function (group) {
      groupsBySlug.set(group.slug, group);
    });

    renderFilters();
    renderGroups();

    statusEl.hidden = true;
    filtersEl.hidden = false;
    groupsEl.hidden = false;
    groupsEl.setAttribute("aria-busy", "false");

    applyFilter(getSlugFromUrl(), { updateUrl: false });
  }

  function loadCatalog() {
    showLoading();
    API.fetchProducts()
      .then(function (products) {
        if (!products.length) {
          var empty = document.createElement("p");
          empty.textContent = "No hay productos disponibles en este momento.";
          groupsEl.hidden = true;
          groupsEl.setAttribute("aria-busy", "false");
          statusEl.hidden = false;
          statusEl.className = "catalog__status state-panel";
          statusEl.setAttribute("role", "status");
          setStatusPanel(empty);
          return;
        }
        initCatalog(products);
      })
      .catch(function () {
        showError();
      });
  }

  filtersEl.addEventListener("click", function (event) {
    var chip = event.target.closest(".filter-chip");
    if (!chip || !filtersEl.contains(chip)) {
      return;
    }
    applyFilter(chip.dataset.filter, { updateUrl: true });
  });

  window.addEventListener("popstate", function () {
    if (groupsBySlug.size) {
      applyFilter(getSlugFromUrl(), { updateUrl: false });
    }
  });

  loadCatalog();
})();
