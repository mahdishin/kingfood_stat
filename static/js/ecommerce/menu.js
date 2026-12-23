
/* ==========================================================
   KINGFOOD | SMART PRODUCT CARDS
   File: static/js/ecommerce/menu.js
========================================================== */

(function ($) {
    "use strict";

    const CARD_SELECTOR = ".special-list .product-card";
    const GRID_SELECTOR = ".special-list";

    let layoutTimer = null;
    let resizeObserver = null;

    /* ------------------------------------------------------
       ISOTOPE LAYOUT
    ------------------------------------------------------ */

    function updateIsotopeLayout() {
        clearTimeout(layoutTimer);

        layoutTimer = setTimeout(function () {
            const $grid = $(GRID_SELECTOR);

            if (
                $grid.length &&
                typeof $grid.isotope === "function" &&
                $grid.data("isotope")
            ) {
                $grid.isotope("layout");
            }
        }, 120);
    }

    /* ------------------------------------------------------
       CHECK CARD CONTENT
    ------------------------------------------------------ */

    function checkCard(card) {
        const text = card.querySelector(".why-text");

        if (!text) {
            return;
        }

        const button = text.querySelector(".btn-warning");

        if (!button) {
            return;
        }

        const cardHeight = card.getBoundingClientRect().height;
        const textHeight = text.scrollHeight;
        const buttonBottom = button.getBoundingClientRect().bottom;
        const cardBottom = card.getBoundingClientRect().bottom;

        const buttonIsOutside = buttonBottom > cardBottom + 2;
        const contentIsOverflowing = text.scrollHeight > text.clientHeight + 2;

        const needsExpansion =
            buttonIsOutside ||
            contentIsOverflowing ||
            textHeight > cardHeight;

        card.classList.toggle("card-expanded", needsExpansion);
    }

    /* ------------------------------------------------------
       CHECK ALL CARDS
    ------------------------------------------------------ */

    function checkAllCards() {
        document.querySelectorAll(CARD_SELECTOR).forEach(checkCard);
    }

    /* ------------------------------------------------------
       HOVER EVENTS
    ------------------------------------------------------ */

    function bindHoverEvents() {
        document.querySelectorAll(CARD_SELECTOR).forEach(function (card) {
            if (card.dataset.hoverBound === "true") {
                return;
            }

            card.dataset.hoverBound = "true";

            card.addEventListener("mouseenter", function () {
                const gridItem = card.closest(".special-grid");

                if (gridItem) {
                    gridItem.classList.add("card-hovered");
                }

                updateIsotopeLayout();
            });

            card.addEventListener("mouseleave", function () {
                const gridItem = card.closest(".special-grid");

                if (gridItem) {
                    gridItem.classList.remove("card-hovered");
                }

                updateIsotopeLayout();
            });
        });
    }

    /* ------------------------------------------------------
       IMAGE LOADING
    ------------------------------------------------------ */

    function bindImageEvents() {
        document.querySelectorAll(CARD_SELECTOR + " img").forEach(function (img) {
            if (img.dataset.layoutBound === "true") {
                return;
            }

            img.dataset.layoutBound = "true";

            if (img.complete) {
                checkCard(img.closest(".product-card"));
                updateIsotopeLayout();
            } else {
                img.addEventListener("load", function () {
                    checkCard(img.closest(".product-card"));
                    updateIsotopeLayout();
                }, { once: true });
            }
        });
    }

    /* ------------------------------------------------------
       RESIZE OBSERVER
    ------------------------------------------------------ */

    function setupResizeObserver() {
        if (!("ResizeObserver" in window)) {
            return;
        }

        if (resizeObserver) {
            resizeObserver.disconnect();
        }

        resizeObserver = new ResizeObserver(function (entries) {
            entries.forEach(function (entry) {
                checkCard(entry.target);
            });
        });

        document.querySelectorAll(CARD_SELECTOR).forEach(function (card) {
            resizeObserver.observe(card);
        });
    }

    /* ------------------------------------------------------
       INITIALIZE
    ------------------------------------------------------ */

    function initializeCards() {
        bindHoverEvents();
        bindImageEvents();
        checkAllCards();
        setupResizeObserver();
        updateIsotopeLayout();
    }

    /* ------------------------------------------------------
       DOCUMENT READY
    ------------------------------------------------------ */

    $(document).ready(function () {
        initializeCards();

        /* Recheck after page images and layout settle */
        window.addEventListener("load", function () {
            initializeCards();
        });

        /* Recheck after Isotope filtering */
        const grid = document.querySelector(GRID_SELECTOR);

        if (grid) {
            $(grid).on("arrangeComplete", function () {
                initializeCards();
            });
        }

        /* Recheck after viewport changes */
        let resizeTimer;

        window.addEventListener("resize", function () {
            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(function () {
                initializeCards();
            }, 200);
        });
    });

})(jQuery);
