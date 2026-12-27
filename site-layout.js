(() => {
    const headerSlot = document.querySelector("[data-site-header]");
    const footerSlot = document.querySelector("[data-site-footer]");

    if (!headerSlot || !footerSlot) {
        throw new Error("Site header and footer placeholders are required.");
    }

    const path = window.location.pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const currentPage = path.endsWith("/cv.html") || path.endsWith("/cv/index.html")
        ? "profile"
        : path.endsWith("/galeri.html") || path.endsWith("/menu/index.html")
            ? "gallery"
            : "home";

    const active = (page) => currentPage === page ? ' aria-current="page"' : "";

    headerSlot.outerHTML = `
        <header class="site-header">
            <a href="/" class="brand" aria-label="Harzen M, Beranda">
                <svg class="brand-mark" aria-hidden="true" width="512" height="512" viewBox="0 0 64 64" fill="none" xmlns="http://w3.org">
                    <defs>
                        <linearGradient id="harzenGold" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stop-color="#F6D38A"/>
                            <stop offset="50%" stop-color="#D4A359"/>
                            <stop offset="100%" stop-color="#9A6F30"/>
                        </linearGradient>
                    </defs>
                    <path d="M15 12H24V27H32L27 35H24V52H15V12Z" stroke="url(#harzenGold)" stroke-width="2.2" stroke-linejoin="miter"/>
                    <path d="M40 12H49V52H40V37H32L37 29H40V12Z" stroke="url(#harzenGold)" stroke-width="2.2" stroke-linejoin="miter"/>
                </svg>
                <span>Harzen</span>
            </a>
            <nav class="top-nav" aria-label="Navigasi utama">
                <a href="/"${active("home")}>Beranda</a>
                <a href="/cv/index.html"${active("profile")}>Profil</a>
                <a href="/menu/index.html"${active("gallery")}>Galeri</a>
                <details class="nav-dropdown">
                    <summary>Aplikasi</summary>
                    <div class="dropdown-menu">
                        <a href="https://harzenm.com">BQ to DL</a>
                    </div>
                </details>
            </nav>
        </header>`;

    footerSlot.outerHTML = `
        <footer class="site-footer">
            &copy; ${new Date().getFullYear()} Harzen &bull; harzenm.com
        </footer>`;
})();
