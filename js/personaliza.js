/* ==========================================================================
   A.L Capital Sublimación — Personaliza tu producto (versión provisional)
   Toma producto, texto y comentarios, arma un mensaje y genera el enlace
   de WhatsApp. El editor visual se implementará en una fase posterior.
   ========================================================================== */

(function () {
  "use strict";

  var form = document.getElementById("form-personaliza");
  var productoInput = document.getElementById("producto");
  var textoInput = document.getElementById("texto");
  var comentariosInput = document.getElementById("comentarios");
  var datalist = document.getElementById("lista-productos");
  var errorEl = document.getElementById("producto-error");
  var resultEl = document.getElementById("resultado-personaliza");
  var previewEl = document.getElementById("mensaje-preview");
  var linkEl = document.getElementById("enlace-whatsapp");
  var statusEl = document.getElementById("form-estado");

  if (!form || !productoInput || !textoInput || !comentariosInput || !resultEl || !linkEl) {
    return;
  }

  /* Sugerencias de producto tomadas del catálogo (si falla la carga, el campo sigue siendo libre). */
  if (datalist && window.ALCapitalProducts) {
    window.ALCapitalProducts.fetchProducts()
      .then(function (products) {
        var fragment = document.createDocumentFragment();
        products.forEach(function (product) {
          var option = document.createElement("option");
          option.value = product.nombre;
          fragment.appendChild(option);
        });
        datalist.replaceChildren(fragment);
      })
      .catch(function () {
        /* Sin sugerencias: el formulario funciona igual escribiendo el producto. */
      });
  }

  function buildMessage(data) {
    var lines = ["Hola, quiero personalizar un producto.", "Producto: " + data.producto];
    if (data.texto) {
      lines.push("Texto o diseño: " + data.texto);
    }
    if (data.comentarios) {
      lines.push("Comentarios: " + data.comentarios);
    }
    return lines.join("\n");
  }

  function showProductError(message) {
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
    productoInput.setAttribute("aria-invalid", "true");
  }

  function clearProductError() {
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
    productoInput.removeAttribute("aria-invalid");
  }

  productoInput.addEventListener("input", function () {
    if (productoInput.value.trim()) {
      clearProductError();
    }
  });

  form.addEventListener("input", function (event) {
    if (!resultEl.hidden && event.target !== linkEl) {
      resultEl.hidden = true;
      if (statusEl) {
        statusEl.textContent = "";
      }
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var producto = productoInput.value.trim().replace(/\s+/g, " ");
    if (!producto) {
      showProductError("Escribe o elige un producto para continuar.");
      productoInput.focus();
      return;
    }
    clearProductError();

    var message = buildMessage({
      producto: producto,
      texto: textoInput.value.trim(),
      comentarios: comentariosInput.value.trim()
    });

    previewEl.textContent = message;
    linkEl.href = window.ALCapital.buildWhatsAppUrl(message);
    resultEl.hidden = false;

    if (statusEl) {
      statusEl.textContent = "Mensaje generado. Ya puedes abrirlo en WhatsApp.";
    }

    linkEl.focus();
  });
})();
