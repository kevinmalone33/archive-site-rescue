// ==UserScript==
// @name         Archive Site Rescue
// @namespace    https://github.com/kevinmalone33
// @version      1.1
// @description  Detects 404s and other dead pages and offers a one-click Wayback Machine redirect
// @author       kevinmalone33
// @match        *://*/*
// @noframes
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    const ARCHIVE_BASE_URL = "https://web.archive.org/web/";

    const OVERLAY_ID = "archive-rescue-overlay";

    const SKIP_DOMAINS = [
        "archive.org",
        "google.com"
    ]

    function should_skip_domain()
    {
        const hostname = location.hostname.toLowerCase();

        for (let i = 0; i < SKIP_DOMAINS.length; ++i)
        {
            const domain = SKIP_DOMAINS[i].toLowerCase();
            if (hostname === domain || hostname.endsWith("." + domain))
            {
                return true;
            }
        }

        return false;
    }

    function get_site_status()
    {
        try {
            const entries = window.performance.getEntriesByType("navigation");
            if (entries.length == 0) return -1;

            const entry = entries[0];
            const status = entry.responseStatus;

            // note: some browsers do not expose responseStatus
            // (firefox < 129, safari), so on those the status-code
            // check never fires and only the title check applies
            if (typeof status !== "number" || status === 0) return -1;

            return status;
        } catch (e) {
            // the browser does not support this way of checking status code
            // (likely too old)
            return -1;
        }
    }

    function determine_looks_dead()
    {
        const title = window.document.title || "";

        const signs_of_death = /not\s+found|page\s+not\s+found|does\s+not\s+exist|no\s+such\s+page|\b404\b|\b410\b/i;
        if (signs_of_death.test(title)) return true;

        return false;
    }

    function construct_overlay()
    {
        const url = window.location.href;
        const archive_url = ARCHIVE_BASE_URL + encodeURIComponent(url);

        const overlay = document.createElement("div");
        overlay.id = OVERLAY_ID;

        overlay.style.position = "fixed";
        overlay.style.bottom = "20px";
        overlay.style.right = "20px";
        overlay.style.zIndex = "999999";
        overlay.style.maxWidth = "250px";
        overlay.style.background = "gray";
        overlay.style.color = "white";
        overlay.style.fontFamily = "monospace";
        overlay.style.fontSize = "14px";
        overlay.style.padding = "14px 14px";
        overlay.style.borderRadius = "10px";
        overlay.style.border = "2px solid black";

        const title = document.createElement("div");
        title.textContent = "Page dead?";
        title.style.fontWeight = "600";
        title.style.fontSize = "15px";
        title.style.marginBottom = "8px";
        title.style.paddingRight = "20px";

        const link = document.createElement("a");
        link.href = archive_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "archive.org";
        link.style.display = "block";
        link.style.textAlign = "center";
        link.style.background = "royalblue";
        link.style.color = "white";
        link.style.padding = "9px 12px";
        link.style.borderRadius = "6px";

        const close = document.createElement("button");
        close.textContent = "x";
        close.title = "Dismiss";
        close.style.position = "absolute";
        close.style.top = "8px";
        close.style.right = "10px";
        close.style.background = "transparent";
        close.style.border = "none";
        close.style.color = "lightgray";
        close.style.cursor = "pointer";
        close.style.fontSize = "18px";
        close.style.lineHeight = "1";
        close.style.padding = "0";

        close.addEventListener("click", () => overlay.remove());

        overlay.appendChild(title);
        overlay.appendChild(link);
        overlay.appendChild(close);

        document.body.appendChild(overlay);
    }


    function main()
    {
        if (should_skip_domain()) return 0;

        if (document.body == null) return 0;

        const existing_overlay_element = document.getElementById(OVERLAY_ID);
        if (existing_overlay_element) existing_overlay_element.remove();

        const site_status = get_site_status();
        const looks_dead = determine_looks_dead();

        if (looks_dead == false && site_status != 404 && site_status != 410) return 0;

        construct_overlay();

        return 0;
    }


    main();
})();
