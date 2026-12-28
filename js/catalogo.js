/* ==========================================================================
   A.L Capital Sublimación — Catálogo
   Carga data/products.json, agrupa por categoría y subcategoría, permite
   filtrar en dos niveles con URL compartible:
   catalogo.html?categoria=tazas&subcategoria=tazas-magicas
   ========================================================================== */

(function () {
  "use strict";

  var API = window.ALCapitalProducts;
  var filtersEl = document.getElementById("catalogo-filtros");
  var categoryFiltersEl = document.getElementById("filtros-categoria");
  var subcategoryFiltersEl = document.getElementById("filtros-subcategoria");
  var subcategoryLevelEl = document.getElementById("filtro-nivel-subcategoria");
  var groupsEl = document.getElementById("catalogo-grupos");
  var statusEl = document.getElementById("catalogo-estado");
  var resultEl = document.getElementById("catalogo-resultado");

  if (!API || !filtersEl || !categoryFiltersEl || !subcategoryFiltersEl || !subcategoryLevelEl || !groupsEl || !statusEl || !resultEl) {
    return;
  }

  var allProducts = [];
  var groups = [];
  var groupsBySlug = new Map();
  var activeCategory = "all";
  var activeSubcategory = "all";
  var renderedSubcategoriesFor = null;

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

  /* ------------------------------------------------------------------------
     Filtros
     ------------------------------------------------------------------------ */
  function createFilterChip(slug, label, count, isActive, ariaLabel) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.dataset.filter = slug;
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
    button.setAttribute("aria-label", ariaLabel || label + ": " + count + " " + productWord(count));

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

  function renderCategoryFilters() {
    var fragment = document.createDocumentFragment();
    fragment.appendChild(
      createFilterChip("all", "Todas", allProducts.length, true, "Todas las categorías: " + allProducts.length + " productos")
    );

    groups.forEach(function (group) {
      fragment.appendChild(
        createFilterChip(group.slug, group.name, group.count, false, group.name + ": " + group.count + " " + productWord(group.count))
      );
    });

    categoryFiltersEl.replaceChildren(fragment);
  }

  function syncCategoryChips() {
    var chips = categoryFiltersEl.querySelectorAll(".filter-chip");
    Array.prototype.forEach.call(chips, function (chip) {
      chip.setAttribute("aria-pressed", chip.dataset.filter === activeCategory ? "true" : "false");
    });
  }

  function renderSubcategoryFilters() {
    var group = groupsBySlug.get(activeCategory) || null;

    /* Solo hay segundo nivel cuando la categoría tiene más de una subcategoría. */
    if (!group || group.subcategories.length <= 1) {
      subcategoryLevelEl.hidden = true;
      subcategoryFiltersEl.replaceChildren();
      renderedSubcategoriesFor = activeCategory;
      return;
    }

    var fragment = document.createDocumentFragment();
    fragment.appendChild(
      createFilterChip("all", "Todas", group.count, activeSubcategory === "all", "Todas las subcategorías de " + group.name + ": " + group.count + " " + productWord(group.count))
    );

    group.subcategories.forEach(function (subcategory) {
      fragment.appendChild(
        createFilterChip(
          subcategory.slug,
          subcategory.name,
          subcategory.count,
          activeSubcategory === subcategory.slug,
          subcategory.name + ": " + subcategory.count + " " + productWord(subcategory.count)
        )
      );
    });

    subcategoryFiltersEl.replaceChildren(fragment);
    subcategoryLevelEl.hidden = false;
    renderedSubcategoriesFor = activeCategory;
  }

  function syncSubcategoryChips() {
    var chips = subcategoryFiltersEl.querySelectorAll(".filter-chip");
    Array.prototype.forEach.call(chips, function (chip) {
      chip.setAttribute("aria-pressed", chip.dataset.filter === activeSubcategory ? "true" : "false");
    });
  }

  /* ------------------------------------------------------------------------
     Tarjetas agrupadas por categoría y subcategoría
     ------------------------------------------------------------------------ */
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
      count.textContent = group.count + " " + productWord(group.count);

      head.appendChild(heading);
      head.appendChild(count);
      section.appendChild(head);

      group.subcategories.forEach(function (subcategory) {
        var block = document.createElement("div");
        block.className = "catalog-subgroup";
        block.dataset.subcategory = subcategory.slug;
        block.hidden = true;

        var showSubheading = group.subcategories.length > 1 || subcategory.name !== group.name;
        if (showSubheading) {
          var subhead = document.createElement("div");
          subhead.className = "catalog-subgroup__head";

          var subheading = document.createElement("h3");
          subheading.className = "catalog-subgroup__title";
          subheading.id = "subcategoria-" + group.slug + "-" + subcategory.slug;
          subheading.textContent = subcategory.name;
          block.setAttribute("aria-labelledby", subheading.id);

          var subcount = document.createElement("span");
          subcount.className = "catalog-subgroup__count";
          subcount.textContent = subcategory.count + " " + productWord(subcategory.count);

          subhead.appendChild(subheading);
          subhead.appendChild(subcount);
          block.appendChild(subhead);
        }

        var grid = document.createElement("div");
        grid.className = "product-grid";

        subcategory.items.forEach(function (product) {
          grid.appendChild(API.createProductCard(product, { showCategory: false, lazy: true }));
        });

        block.appendChild(grid);
        section.appendChild(block);
      });

      fragment.appendChild(section);
    });

    groupsEl.replaceChildren(fragment);
  }

  /* ------------------------------------------------------------------------
     Estado, URL y aplicación de filtros
     ------------------------------------------------------------------------ */
  function getStateFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      return {
        category: params.get("categoria") || "all",
        subcategory: params.get("subcategoria") || "all"
      };
    } catch (error) {
      return { category: "all", subcategory: "all" };
    }
  }

  function normalizeState(categorySlug, subcategorySlug) {
    var group = groupsBySlug.get(categorySlug) || null;
    if (!group) {
      return { category: "all", subcategory: "all" };
    }

    var subcategory = "all";
    if (subcategorySlug && subcategorySlug !== "all") {
      var match = group.subcategories.find(function (sub) {
        return sub.slug === subcategorySlug;
      });
      if (match) {
        subcategory = match.slug;
      }
    }

    return { category: group.slug, subcategory: subcategory };
  }

  function updateUrl() {
    try {
      var url = new URL(window.location.href);
      url.searchParams.delete("categoria");
      url.searchParams.delete("subcategoria");

      if (activeCategory !== "all") {
        url.searchParams.set("categoria", activeCategory);
        if (activeSubcategory !== "all") {
          url.searchParams.set("subcategoria", activeSubcategory);
        }
      }

      window.history.replaceState(null, "", url.toString());
    } catch (error) {
      /* Si el navegador bloquea history (por ejemplo, en file://), el filtro sigue funcionando. */
    }
  }

  function updateResultText() {
    if (activeCategory === "all") {
      resultEl.textContent = "Mostrando los " + allProducts.length + " productos del catálogo.";
      return;
    }

    var group = groupsBySlug.get(activeCategory);
    if (activeSubcategory !== "all") {
      var subcategory = group.subcategories.find(function (sub) {
        return sub.slug === activeSubcategory;
      });
      if (subcategory) {
        resultEl.textContent =
          "Mostrando " + subcategory.count + " " + productWord(subcategory.count) + " en " + group.name + " · " + subcategory.name + ".";
        return;
      }
    }

    resultEl.textContent = "Mostrando " + group.count + " " + productWord(group.count) + " en " + group.name + ".";
  }

  function applyFilters(categorySlug, subcategorySlug, options) {
    options = options || {};
    var state = normalizeState(categorySlug, subcategorySlug);
    activeCategory = state.category;
    activeSubcategory = state.subcategory;

    syncCategoryChips();
    if (renderedSubcategoriesFor !== activeCategory) {
      renderSubcategoryFilters();
    } else {
      syncSubcategoryChips();
    }

    var sections = groupsEl.querySelectorAll(".catalog-group");
    Array.prototype.forEach.call(sections, function (section) {
      var categoryVisible = activeCategory === "all" || section.dataset.category === activeCategory;
      section.hidden = !categoryVisible;

      var visibleCount = 0;
      var blocks = section.querySelectorAll(".catalog-subgroup");
      Array.prototype.forEach.call(blocks, function (block) {
        var subcategoryVisible = categoryVisible && (activeSubcategory === "all" || block.dataset.subcategory === activeSubcategory);
        block.hidden = !subcategoryVisible;
        if (subcategoryVisible) {
          visibleCount += block.querySelectorAll(".product-card").length;
        }
      });

      var countEl = section.querySelector(".catalog-group__count");
      if (countEl) {
        countEl.textContent = visibleCount + " " + productWord(visibleCount);
      }
    });

    updateResultText();

    if (options.updateUrl !== false) {
      updateUrl();
    }
  }

  function initCatalog(products) {
    allProducts = products;
    groups = API.groupProducts(products);
    groupsBySlug = new Map();
    groups.forEach(function (group) {
      groupsBySlug.set(group.slug, group);
    });

    renderedSubcategoriesFor = null;
    renderCategoryFilters();
    renderGroups();

    statusEl.hidden = true;
    filtersEl.hidden = false;
    groupsEl.hidden = false;
    groupsEl.setAttribute("aria-busy", "false");

    var initial = getStateFromUrl();
    applyFilters(initial.category, initial.subcategory, { updateUrl: false });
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

  categoryFiltersEl.addEventListener("click", function (event) {
    var chip = event.target.closest(".filter-chip");
    if (!chip || !categoryFiltersEl.contains(chip)) {
      return;
    }
    applyFilters(chip.dataset.filter, "all", { updateUrl: true });
  });

  subcategoryFiltersEl.addEventListener("click", function (event) {
    var chip = event.target.closest(".filter-chip");
    if (!chip || !subcategoryFiltersEl.contains(chip)) {
      return;
    }
    applyFilters(activeCategory, chip.dataset.filter, { updateUrl: true });
  });

  window.addEventListener("popstate", function () {
    if (groupsBySlug.size) {
      var state = getStateFromUrl();
      applyFilters(state.category, state.subcategory, { updateUrl: false });
    }
  });

  loadCatalog();
})();
