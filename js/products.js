/* ==========================================================================
   A.L Capital Sublimación — productos
   Carga data/products.json y construye las tarjetas reutilizables.
   Se usa en index.html, catalogo.html y personaliza.html.
   ========================================================================== */

(function () {
  "use strict";

  var DATA_URL = "data/products.json";
  var PLACEHOLDER_IMG = "img/placeholder-producto.svg";
  var cache = null;

  var ICON_WHATSAPP =
    '<svg class="icon icon--fill" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>' +
    "</svg>";

  function slugify(value) {
    return String(value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function fetchProducts() {
    if (cache) {
      return Promise.resolve(cache);
    }

    return fetch(DATA_URL, { cache: "no-cache" })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Respuesta " + response.status + " al cargar " + DATA_URL);
        }
        return response.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) {
          throw new Error("El formato de " + DATA_URL + " no es una lista de productos.");
        }
        cache = data;
        return cache;
      });
  }

  function formatPrice(value) {
    var price = Number(value);
    if (!isFinite(price) || price <= 0) {
      return "Consultar precio";
    }
    var hasDecimals = Math.round(price * 100) % 100 !== 0;
    var formatted = hasDecimals ? price.toFixed(2).replace(".", ",") : String(Math.round(price));
    return "USD " + formatted;
  }

  function groupProducts(products) {
    var categories = new Map();

    products.forEach(function (product) {
      var categoryName = product.categoria || "Otros";
      var subcategoryName = product.subcategoria || "Otros";

      if (!categories.has(categoryName)) {
        categories.set(categoryName, {
          name: categoryName,
          slug: slugify(categoryName),
          count: 0,
          items: [],
          subcategories: new Map()
        });
      }

      var category = categories.get(categoryName);
      category.items.push(product);
      category.count += 1;

      if (!category.subcategories.has(subcategoryName)) {
        category.subcategories.set(subcategoryName, {
          name: subcategoryName,
          slug: slugify(subcategoryName),
          count: 0,
          items: []
        });
      }

      var subcategory = category.subcategories.get(subcategoryName);
      subcategory.items.push(product);
      subcategory.count += 1;
    });

    return Array.from(categories.values()).map(function (category) {
      return {
        name: category.name,
        slug: category.slug,
        count: category.count,
        items: category.items,
        subcategories: Array.from(category.subcategories.values())
      };
    });
  }

  function buildProductAlt(product) {
    var name = product.nombre || "Producto personalizado";
    var feminine = /^(Taza|Franela|Gorra|Lámpara|Libreta|Caja)\b/.test(name);
    return name + (feminine ? " personalizada en Caracas" : " personalizado en Caracas");
  }

  function createProductImage(product, options) {
    var lazy = !options || options.lazy !== false;
    var basePath = "img/productos/" + encodeURIComponent(String(product.id));

    var picture = document.createElement("picture");

    var source = document.createElement("source");
    source.type = "image/webp";
    source.srcset = basePath + ".webp";

    var img = document.createElement("img");
    img.src = basePath + ".jpg";
    img.alt = buildProductAlt(product);
    img.width = 640;
    img.height = 480;
    img.loading = lazy ? "lazy" : "eager";
    img.decoding = "async";

    /* Si el JPG y el WebP no existen o fallan, se retira <source> y se muestra el SVG de respaldo. */
    img.addEventListener("error", function handleError() {
      img.removeEventListener("error", handleError);
      var parent = img.parentNode;
      if (parent && parent.tagName === "PICTURE") {
        var sources = parent.querySelectorAll("source");
        Array.prototype.forEach.call(sources, function (item) {
          item.remove();
        });
      }
      img.src = PLACEHOLDER_IMG;
      img.classList.add("is-placeholder");
    });

    picture.appendChild(source);
    picture.appendChild(img);
    return picture;
  }

  function createProductCard(product, options) {
    options = options || {};
    var showCategory = options.showCategory !== false;
    var lazy = options.lazy !== false;
    var soldOut = product.agotado === true;
    var numericPrice = Number(product.precio_usd);
    var consultPrice = !isFinite(numericPrice) || numericPrice <= 0;

    var card = document.createElement("article");
    card.className = "product-card" + (soldOut ? " product-card--soldout" : "");
    card.setAttribute("data-product-id", String(product.id));

    /* Imagen + distintivo de agotado */
    var media = document.createElement("div");
    media.className = "product-card__media";
    media.appendChild(createProductImage(product, { lazy: lazy }));

    if (soldOut) {
      var soldOutBadge = document.createElement("span");
      soldOutBadge.className = "badge badge--soldout";
      soldOutBadge.textContent = "Agotado";
      media.appendChild(soldOutBadge);
    }

    /* Contenido */
    var body = document.createElement("div");
    body.className = "product-card__body";

    if (showCategory) {
      var category = document.createElement("p");
      category.className = "product-card__cat";
      category.textContent = product.categoria;
      body.appendChild(category);
    }

    var title = document.createElement("h3");
    title.className = "product-card__title";
    title.textContent = product.nombre;
    body.appendChild(title);

    var priceRow = document.createElement("p");
    priceRow.className = "product-card__price-row";

    var price = document.createElement("span");
    if (consultPrice) {
      price.className = "product-card__price product-card__price--consultar";
      price.textContent = "Consultar precio";
      priceRow.appendChild(price);
    } else {
      price.className = "product-card__price";
      price.textContent = formatPrice(numericPrice);
      priceRow.appendChild(price);

      var priceNote = document.createElement("span");
      priceNote.className = "product-card__price-note";
      priceNote.textContent = "Precio referencial";
      priceRow.appendChild(priceNote);
    }
    body.appendChild(priceRow);

    /* Acción */
    var actions = document.createElement("div");
    actions.className = "product-card__actions";

    if (soldOut) {
      var disabledButton = document.createElement("button");
      disabledButton.type = "button";
      disabledButton.className = "btn btn--card btn--block";
      disabledButton.disabled = true;
      disabledButton.textContent = "Agotado";
      actions.appendChild(disabledButton);
    } else {
      var link = document.createElement("a");
      link.className = "btn btn--primary btn--card btn--block";
      link.href = window.ALCapital.buildWhatsAppUrl("Hola, quiero pedir: " + product.nombre);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", "Pedir por WhatsApp: " + product.nombre);
      link.innerHTML = ICON_WHATSAPP;

      var linkText = document.createElement("span");
      linkText.textContent = "Pedir por WhatsApp";
      link.appendChild(linkText);
      actions.appendChild(link);
    }

    body.appendChild(actions);
    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  window.ALCapitalProducts = {
    fetchProducts: fetchProducts,
    formatPrice: formatPrice,
    groupProducts: groupProducts,
    createProductCard: createProductCard,
    slugify: slugify,
    buildProductAlt: buildProductAlt,
    PLACEHOLDER_IMG: PLACEHOLDER_IMG,
    iconWhatsApp: ICON_WHATSAPP
  };
})();
