// Keep ProjectTitle pages in the same tab; external sources may open separately.
export const initLinkTargets = () => {
    const applyTargets = (root = document) => {
        const anchors = [
            ...(root.matches?.("a[href]") ? [root] : []),
            ...root.querySelectorAll("a[href]"),
        ];
        anchors.forEach((anchor) => {
            const href = anchor.getAttribute("href");
            if (!href || anchor.hasAttribute("download")) return;
            let url;
            try { url = new URL(href, window.location.href); } catch { return; }
            if (url.protocol !== "http:" && url.protocol !== "https:") return;
            if (url.origin === window.location.origin) {
                const rootPath = url.pathname === "/" || url.pathname === "/index.html";
                if ((rootPath && ["#hero", "#news", "#front"].includes(url.hash)) ||
                    (url.pathname === "/portfolio.html" && url.hash === "#hero")) {
                    anchor.setAttribute("href", "/");
                } else if (rootPath && ["#portfolio", "#services", "#faq"].includes(url.hash)) {
                    anchor.setAttribute("href", "/portfolio.html" + url.hash);
                }
                anchor.setAttribute("target", "_self");
                anchor.removeAttribute("rel");
            } else {
                anchor.setAttribute("target", "_blank");
                anchor.setAttribute("rel", "noopener noreferrer");
            }
        });
    };
    applyTargets();
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            mutation.addedNodes.forEach((node) => {
                if (node instanceof HTMLElement) applyTargets(node);
            });
        });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
};
