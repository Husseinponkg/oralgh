(function() {
    'use strict';

    function loadAdMob() {
        return new Promise(function(resolve) {
            var existingScript = document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
            if (existingScript) {
                resolve();
                return;
            }

            var script = document.createElement('script');
            script.async = true;
            script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
            script.onload = resolve;
            script.onerror = resolve;
            document.head.appendChild(script);
        });
    }

    function createAdContainer() {
        var container = document.createElement('div');
        container.className = 'ad-container';
        container.style.cssText = 'margin: 20px auto; padding: 10px; width: 100%; max-width: 728px; text-align: center;';
        container.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-3976598164930667" data-ad-slot="0000000000" data-ad-format="auto"></ins>';
        return container;
    }

    function initAds() {
        loadAdMob().then(function() {
            var footer = document.querySelector('footer');
            if (footer && footer.parentNode) {
                var adContainer = createAdContainer();
                footer.parentNode.insertBefore(adContainer, footer);
            }

            if (typeof window.adsbygoogle !== 'undefined') {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAds);
    } else {
        initAds();
    }
})();
