# Search Preview Studio

Search Preview Studio is a browser-based technical SEO tool. Draft a page title and meta description, preview the search snippet and Open Graph social card, and export escaped HTML metadata for your site.

## Run locally

Open **index.html** or serve the directory with Python and visit **http://localhost:8000**.

    python3 -m http.server 8000

The app uses plain HTML, CSS, and JavaScript. It has no installation step, API key, or backend.

## What it does

- Previews the page title, description, and canonical site address as a search result or social card.
- Counts title and description characters and flags invalid web URLs.
- Exports title, description, canonical, and Open Graph tags as copyable text or HTML.
- Restores the draft from browser storage when storage is available.

The previews are illustrative. The social image uses a placeholder while its URL is included in the HTML export. The app makes no external requests for the page or image.

## Related project

Use [Project Brief Builder](https://github.com/tanjim0021/project-brief-builder) to define a website's scope and deliverables before preparing its metadata.
