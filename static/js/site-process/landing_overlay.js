(function () {
    "use strict";

    const KEY = "kingfood_landing_shown";
    const FADE_DURATION = 700;

    let overlay = null;
    let closing = false;

    function getOverlay() {
        return document.getElementById("landing-screen");
    }

    function wasShown() {
        try {
            return sessionStorage.getItem(KEY) === "1";
        } catch (error) {
            return false;
        }
    }

    function markShown() {
        try {
            sessionStorage.setItem(KEY, "1");
        } catch (error) {
            console.warn("Session storage unavailable.");
        }
    }

    function closeLanding() {
        if (closing) return;

        closing = true;

        if (!overlay) {
            document.body.classList.remove("kingfood-landing-active");
            return;
        }

        overlay.classList.add("is-closing");

        window.setTimeout(function () {
            overlay.remove();
            document.body.classList.remove("kingfood-landing-active");

            window.dispatchEvent(
                new CustomEvent("kingfood:landing-finished")
            );
        }, FADE_DURATION);
    }

    function initialize() {
        overlay = getOverlay();

        if (!overlay) return;

        if (wasShown()) {
            overlay.remove();
            return;
        }

        markShown();

        document.body.classList.add("kingfood-landing-active");

        window.KingfoodLanding = {
            close: closeLanding
        };
    }

    window.KingfoodLanding = {
        close: closeLanding
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, {
            once: true
        });
    } else {
        initialize();
    }
})();
(function () {
    try {
        const key = 'kingfood_landing_shown';

        if (!sessionStorage.getItem(key)) {
            sessionStorage.setItem(key, '1');
            document.documentElement.classList.add('kingfood-landing-active');
        }
    } catch (e) {
        // اگر sessionStorage در دسترس نبود، لندینگ نمایش داده نمی‌شود.
    }
})();
    (function () {
        "use strict";

        const KEY = "kingfood_landing_timestamp";
        const DURATION = 30 * 60 * 1000;
        const FADE_DURATION = 500;

        let started = false;
        let closed = false;

        function getLanding() {
            return document.getElementById("landing-screen");
        }

        function shouldShowLanding() {
            try {
                const timestamp = Number(sessionStorage.getItem(KEY));

                if (!timestamp) return true;

                const elapsed = Date.now() - timestamp;

                if (elapsed < 0 || elapsed >= DURATION) {
                    sessionStorage.removeItem(KEY);
                    return true;
                }

                return false;
            } catch (error) {
                return true;
            }
        }

        function executeDeferredScripts() {
            if (started) return;

            started = true;

            const scripts = Array.from(
                document.querySelectorAll(
                    'script[type="text/plain"][data-deferred-src], ' +
                    'script[type="text/plain"][data-deferred]'
                )
            );

            let chain = Promise.resolve();

            scripts.forEach(function (original) {
                chain = chain.then(function () {
                    return new Promise(function (resolve) {
                        const script = document.createElement("script");
                        const src = original.getAttribute("data-deferred-src");

                        Array.from(original.attributes).forEach(function (attr) {
                            if (
                                attr.name !== "type" &&
                                attr.name !== "data-deferred-src" &&
                                attr.name !== "data-deferred"
                            ) {
                                script.setAttribute(attr.name, attr.value);
                            }
                        });

                        if (src) {
                            script.async = false;

                            script.onload = resolve;

                            script.onerror = function () {
                                console.error("Script failed:", src);
                                resolve();
                            };

                            script.src = src;
                            document.body.appendChild(script);
                        } else {
                            script.textContent = original.textContent;
                            document.body.appendChild(script);
                            resolve();
                        }

                        original.remove();
                    });
                });
            });
        }

        function closeLanding() {
            if (closed) return;

            closed = true;

            const landing = getLanding();

            if (!landing) {
                document.body.classList.remove("landing-active");
                executeDeferredScripts();
                return;
            }

            landing.style.transition = "opacity " + FADE_DURATION + "ms ease";
            landing.style.opacity = "0";

            setTimeout(function () {
                landing.remove();
                document.body.classList.remove("landing-active");
                executeDeferredScripts();
            }, FADE_DURATION);
        }

        function initialize() {
            if (!shouldShowLanding()) {
                const landing = getLanding();

                if (landing) landing.remove();

                executeDeferredScripts();
                return;
            }

            try {
                sessionStorage.setItem(KEY, String(Date.now()));
            } catch (error) {
                console.warn("Session storage unavailable.");
            }

            const landing = getLanding();

            if (!landing) {
                executeDeferredScripts();
                return;
            }

            document.body.classList.add("landing-active");

            window.addEventListener(
                "kingfood:landing-complete",
                closeLanding,
                { once: true }
            );
        }

        window.KingfoodLanding = {
            close: closeLanding,
            execute: executeDeferredScripts
        };

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", initialize, { once: true });
        } else {
            initialize();
        }

    })();

    function initialize() {
    overlay = getOverlay();

    if (!overlay) return;

    if (!document.documentElement.classList.contains('kf-show-landing')) {
        overlay.remove();
        return;
    }

    document.body.classList.add('kingfood-landing-active');

    window.KingfoodLanding = {
        close: closeLanding
    };
}
