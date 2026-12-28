/* ==========================================================================
   A.L Capital Sublimación — Inicio
   Renderiza 3 productos destacados tomados de data/products.json.
   Para cambiar la selección, edita FEATURED_IDS con los id del catálogo.
   ========================================================================== */

(function () {
  "use strict";

  var FEATURED_IDS = [6, 14, 20]; // Taza mágica · Termo de acero tapa rosada 600 ml · Franela oversize

  var grid = document.getElementById("productos-destacados");
  var status = document.getElementById("destacados-estado");

  if (!grid || !window.ALCapitalProducts) {
    return;
  }

  function showError() {
    grid.hidden = true;
    grid.setAttribute("aria-busy", "false");

    if (!status) {
      return;
    }

    status.hidden = false;
    status.classList.add("catalog-status--error");
    var spinner = status.querySelector(".spinner");
    if (spinner) {
      spinner.hidden = true;
    }
    var text = status.querySelector("[data-status-text]");
    if (text) {
      text.textContent =
        "No pudimos cargar los productos destacados en este momento. Puedes ver el catálogo completo o escribirnos por WhatsApp.";
    }
  }

  window.ALCapitalProducts.fetchProducts()
    .then(function (products) {
      var selected = FEATURED_IDS.map(function (id) {
        return products.find(function (product) {
          return product.id === id;
        });
      }).filter(Boolean);

      /* Si falta alguno de los id elegidos, completa la selección con productos disponibles. */
      if (selected.length < 3) {
        products.forEach(function (product) {
          if (selected.length < 3 && product.agotado !== true && selected.indexOf(product) === -1) {
            selected.push(product);
          }
        });
      }

      var fragment = document.createDocumentFragment();
      selected.slice(0, 3).forEach(function (product) {
        fragment.appendChild(
          window.ALCapitalProducts.createProductCard(product, { showCategory: true, lazy: true })
        );
      });

      grid.replaceChildren(fragment);
      grid.hidden = false;
      grid.setAttribute("aria-busy", "false");

      if (status) {
        status.hidden = true;
      }
    })
    .catch(function () {
      showError();
    });
})();
