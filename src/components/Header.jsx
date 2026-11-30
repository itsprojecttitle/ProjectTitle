import React, { useMemo, useState } from "react";
const Header = ({
    isMenuOpen,
    onToggleMenu,
    onNavigate,
    homeHref = "/#hero",
    portfolioHref = "/#portfolio",
    showBookNow = false,
    ctaLabel = "Book Now",
}) => {
    const [isPeek, setIsPeek] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const triggerHeaderHide = () => {
        const header = document.getElementById("main-header");
        if (!header) return;
        if (header.classList.contains("is-peek")) return;
        header.classList.add("is-transitioning");
        window.setTimeout(() => header.classList.remove("is-transitioning"), 700);
    };
    const showHeaderInstant = (duration = 3000) => {
        const header = document.getElementById("main-header");
        if (!header) return;
        header.classList.add("is-instant");
        header.classList.remove("is-transitioning");
        header.classList.remove("is-hidden");
        header.classList.add("is-peek");
        window.setTimeout(() => header.classList.remove("is-instant"), 0);
        window.setTimeout(() => header.classList.remove("is-peek"), duration);
    };
    const peekHeader = () => showHeaderInstant(3000);
    const isHomePath = () => {
        const path = window.location.pathname;
        return path === "/" || path.endsWith("/index.html") || path.endsWith("/Home.html");
    };

    const handleNavClick = (event, id, href) => {
        if (!href) return;
        if (event?.currentTarget?.target === "_blank") return;
        if (href.startsWith("#") && onNavigate) {
            onNavigate(event, id);
            return;
        }
        if (href.startsWith("/#")) {
            event.preventDefault();
            if (isHomePath()) {
                onNavigate?.(event, id);
            } else {
                try {
                    if (id) sessionStorage.setItem("scrollTarget", id);
                } catch (error) {
                    // ignore storage failures
                }
                window.location.assign(href);
            }
        }
    };
    const handleLogoClick = (event) => {
        if (event?.currentTarget?.target === "_blank") return;
        const isHomePath =
            window.location.pathname === "/" ||
            window.location.pathname.endsWith("/index.html");
        const isHomeAnchor = homeHref.startsWith("#") || homeHref.startsWith("/#");
        if (isHomePath && isHomeAnchor) {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };
    const isBookNowPage = window.location.pathname.endsWith("/BookNow.html");
    const primaryNav = {
        label: "Home",
        href: homeHref,
        className: "header-links",
        onClick: (event) => {
            peekHeader();
            triggerHeaderHide();
            handleLogoClick(event);
        },
    };
    const ctaText = isBookNowPage ? "Home" : ctaLabel;
    const searchItems = useMemo(
        () => [
            { label: "Home", href: "/#hero" },
            { label: "Portfolio", href: "/#portfolio" },
            { label: "Gallery", href: "/Gallery.html" },
            { label: "Media", href: "/media.html" },
            { label: "CYPHER", href: "/Project-Britania.html" },
            { label: "Mockumentary", href: "/Mockumentary.html" },
            { label: "News", href: "/#news" },
            { label: "Contact us", href: "/Contact.html" },
            { label: "FAQs", href: "/#faq" },
            { label: "Forums", href: "/forums.html" },
            { label: "Book Now", href: "/BookNow.html" },
            { label: "Videography", href: "/Videography.html" },
            { label: "Photography", href: "/Photography.html" },
            { label: "Studio", href: "/Studio.html" },
            { label: "Project Campaign*", href: "/Promotion.html" },
            { label: "Service Packages", href: "/ServicePackages-Bundles.html" },
        ],
        []
    );
    const findMatch = (query) => {
        const normalized = query.trim().toLowerCase();
        if (!normalized) return null;
        return (
            searchItems.find((item) => item.label.toLowerCase() === normalized) ||
            searchItems.find((item) =>
                item.label.toLowerCase().startsWith(normalized)
            ) ||
            searchItems.find((item) =>
                item.label.toLowerCase().includes(normalized)
            )
        );
    };
    const handleSearchSubmit = () => {
        const match = findMatch(searchQuery);
        if (!match) return;
        window.open(match.href, "_blank", "noopener,noreferrer");
    };

    return (
        <>
            <header
                id="main-header"
                className={`tw-z-20 tw-flex tw-h-[60px] tw-w-full tw-px-[5%] tw-text-white max-lg:tw-px-2 tw-justify-between lg:tw-justify-around tw-items-center tw-transition-transform tw-duration-300 ${
                    isPeek ? "is-peek" : ""
                }`}
                style={{ width: "100%", zIndex: 100 }}
                onMouseEnter={() => setIsPeek(true)}
                onMouseLeave={() => setIsPeek(false)}
            >
            <a
                href={homeHref}
                aria-label="Project Title home"
                onClick={handleLogoClick}
                className="header-logo"
            >
                <img
                    src="/assets/projecttitle-logo-main.png"
                    alt="Project Title"
                    className="site-logo tw-object-contain"
                />
            </a>

            <div className="header-cta-wrap tw-flex tw-place-items-center tw-gap-6 max-lg:tw-hidden desktop-only">
                <nav className="header-nav-center tw-flex tw-gap-6">
                    <a className={primaryNav.className} href={primaryNav.href} onClick={primaryNav.onClick}>
                        {primaryNav.label}
                    </a>
                    <a
                        className="header-links"
                        href={portfolioHref}
                        onClick={(event) => {
                            peekHeader();
                            triggerHeaderHide();
                            handleNavClick(event, "portfolio", portfolioHref);
                        }}
                    >
                        Portfolio
                    </a>
                    <a
                        className="header-links"
                        href="/Gallery.html"
                        onClick={() => {
                            peekHeader();
                            triggerHeaderHide();
                        }}
                    >
                        Gallery
                    </a>
                    <a
                        className="header-links"
                        href="/media.html"
                        onClick={() => {
                            peekHeader();
                            triggerHeaderHide();
                        }}
                    >
                        Media
                    </a>
                    <a
                        className="header-links"
                        href="/#news"
                        onClick={() => {
                            peekHeader();
                            triggerHeaderHide();
                        }}
                    >
                        News
                    </a>
                    <a
                        className="header-links"
                        href="/Contact.html"
                        onClick={() => {
                            peekHeader();
                            triggerHeaderHide();
                        }}
                    >
                        Contact us
                    </a>
                    <a
                        className="header-links header-britania-link"
                        href="/Project-Britania.html"
                        onClick={() => {
                            peekHeader();
                            triggerHeaderHide();
                        }}
                    >
                        CYPHER
                    </a>
                    <a
                        className="header-links header-britania-link header-mockumentary-link"
                        href="/Mockumentary.html"
                        onClick={() => {
                            peekHeader();
                            triggerHeaderHide();
                        }}
                    >
                        MOCKUMENTARY
                    </a>
                </nav>
            </div>
            <div className="header-cta-row max-lg:tw-hidden desktop-only">
                <div className="header-search-bar">
                    <button
                        type="button"
                        className="header-search-submit"
                        aria-label="Search"
                        onClick={handleSearchSubmit}
                    >
                        <i className="bi bi-search" aria-hidden="true"></i>
                    </button>
                    <input
                        type="search"
                        placeholder="Search..."
                        aria-label="Search"
                        list="header-search-options"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                event.preventDefault();
                                handleSearchSubmit();
                            }
                        }}
                    />
                </div>
                <datalist id="header-search-options">
                    {searchItems.map((item) => (
                        <option key={item.href} value={item.label} />
                    ))}
                </datalist>
                {showBookNow ? (
                    <div className="header-cta-stack">
                        <a
                            href={isBookNowPage ? "/" : "/BookNow.html"}
                            aria-label="signup"
                            className="header-cta header-cta-desktop tw-flex tw-h-[40px] tw-place-items-center tw-gap-2 tw-bg-secondary tw-p-1 tw-px-4 tw-text-black tw-mt-1 tw-transition-colors tw-duration-[0.5s] hover:tw-bg-black hover:tw-text-white"
                            onClick={() => {
                                peekHeader();
                                triggerHeaderHide();
                            }}
                        >
                            <span>{ctaText}</span>
                        </a>
                    </div>
                ) : null}
            </div>
            <div className="tw-flex tw-items-center tw-gap-4 lg:tw-hidden mobile-only">
                <nav className="mobile-feature-links" aria-label="Featured projects">
                    <a className="header-links header-britania-link" href="/Project-Britania.html">
                        CYPHER
                    </a>
                    <a className="header-links header-britania-link header-mockumentary-link" href="/Mockumentary.html">
                        MOCKUMENTARY
                    </a>
                </nav>
                {showBookNow ? (
                    <div className="header-cta-stack">
                        <a
                            href={isBookNowPage ? "/" : "/BookNow.html"}
                            aria-label="signup"
                            className="header-cta tw-flex tw-h-[40px] tw-place-items-center tw-gap-2 tw-bg-secondary tw-p-1 tw-px-4 tw-text-black tw-mt-1 tw-transition-colors tw-duration-[0.5s] hover:tw-bg-black hover:tw-text-white"
                            onClick={() => {
                                peekHeader();
                                triggerHeaderHide();
                            }}
                        >
                            <span>{ctaText}</span>
                        </a>
                    </div>
                ) : null}
                <button
                    id="burger-toggle"
                    className={`hamburger-button ${isMenuOpen ? "is-open" : ""}`}
                    aria-label="Toggle navigation"
                    aria-expanded={isMenuOpen ? "true" : "false"}
                    onClick={(event) => {
                        event.stopPropagation();
                        peekHeader();
                        onToggleMenu();
                    }}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
            </header>
            {!isHomePath() ? (
                <div className="social-float" aria-label="Social links">
                    <a
                        href="/facebook.html"
                        aria-label="Facebook"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="bi bi-facebook"></i>
                    </a>
                    <a
                        href="https://www.instagram.com/projecttitle/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="bi bi-instagram"></i>
                    </a>
                    <a
                        href="https://x.com/ItsProjectTitle"
                        aria-label="X"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="bi bi-twitter-x"></i>
                    </a>
                    <a
                        href="https://www.tiktok.com/@projecttitle"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="bi bi-tiktok"></i>
                    </a>
                    <a
                        href="https://www.youtube.com/@ProjectTitle"
                        aria-label="YouTube"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="bi bi-youtube"></i>
                    </a>
                </div>
            ) : null}
        </>
    );
};

export default Header;
