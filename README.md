# Search Preview Studio

Draft search and social metadata in the browser, preview how the copy reads, and export escaped HTML tags for your page.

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
