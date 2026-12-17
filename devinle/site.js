class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <header>
            <a href="/"><h1>Devin Joe</h1></a>
            <nav>
                <a href="/">Home</a>
                <a href="/blog">Blog</a>
                <a href="/projects">Projects</a>
            </nav>
        </header>
        `;
    }
}
customElements.define('site-header', SiteHeader);

class SiteLightHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <header>
            <a href="https://devinjoe.dev"><h1>Devin Joe</h1></a>
        </header>
        `;
    }
}
customElements.define('site-light-header', SiteLightHeader);

class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <footer>
            <p>&copy; 2026 Devin Joe. All rights reserved. This website is 100% human-made ;)</p>
        </footer>
        `;
    }
}
customElements.define('site-footer', SiteFooter);
