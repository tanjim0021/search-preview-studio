"use strict";

const storageKey = "search-preview-studio.v1";
const fields = {
  title: document.getElementById("page-title"),
  description: document.getElementById("description"),
  canonical: document.getElementById("canonical"),
  image: document.getElementById("social-image"),
};
const example = {
  title: "Web Design for Small Businesses | North Studio",
  description: "Explore responsive website design, clear project timelines, and practical support for your next business website.",
  canonical: "https://example.com/services/web-design",
  image: "",
};

const tags = document.getElementById("tags");
const copyButton = document.getElementById("copy");
const downloadButton = document.getElementById("download");
const exportStatus = document.getElementById("export-status");
const editor = document.getElementById("editor");
const modeButtons = document.querySelectorAll("[data-mode]");

function fill(values) {
  for (const [name, field] of Object.entries(fields)) {
    field.value = typeof values?.[name] === "string" ? values[name] : "";
  }
}

function readDraft() {
  try {
    return JSON.parse(localStorage.getItem(storageKey));
  } catch {
    return null;
  }
}

function saveDraft(values) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(values));
  } catch {
    // Export still works when browser storage is unavailable.
  }
}

function parseWebUrl(input) {
  try {
    const url = new URL(input);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

function escapeHtml(value) {
  const characters = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return value.replace(/[&<>"']/g, (character) => characters[character]);
}

function htmlTags(title, description, canonical, image) {
  const output = [];
  if (title) output.push("<title>" + escapeHtml(title) + "</title>");
  if (description) output.push('<meta name="description" content="' + escapeHtml(description) + '">');
  if (canonical) output.push('<link rel="canonical" href="' + escapeHtml(canonical.href) + '">');
  if (output.length || image) output.push('<meta property="og:type" content="website">');
  for (const [name, value] of Object.entries({ title, description, url: canonical?.href, image: image?.href })) {
    if (value) output.push('<meta property="og:' + name + '" content="' + escapeHtml(value) + '">');
  }
  return output.length ? output.join("\n") + "\n" : "";
}

function showUrlHint(field, hintId, validUrl, normalText) {
  const invalid = field.value.trim() !== "" && !validUrl;
  const hint = document.getElementById(hintId);
  field.setAttribute("aria-invalid", String(invalid));
  hint.classList.toggle("invalid-hint", invalid);
  hint.textContent = invalid ? "Enter a complete http:// or https:// URL without a username or password." : normalText;
}

function render() {
  const values = Object.fromEntries(Object.entries(fields).map(([name, field]) => [name, field.value]));
  const title = values.title.trim();
  const description = values.description.trim();
  const canonical = parseWebUrl(values.canonical.trim());
  const image = parseWebUrl(values.image.trim());
  const domain = canonical?.hostname || "example.com";
  const initial = [...domain][0].toUpperCase();

  document.getElementById("title-count").textContent = [...values.title].length + " characters";
  document.getElementById("description-count").textContent = [...values.description].length + " characters";
  showUrlHint(fields.canonical, "canonical-hint", canonical, "Use the full URL of the preferred page.");
  showUrlHint(fields.image, "image-hint", image, "The URL appears in the exported Open Graph tags.");
  document.getElementById("search-path").textContent = canonical ? canonical.origin + canonical.pathname : "https://example.com";
  document.getElementById("site-mark").textContent = initial;
  document.getElementById("social-mark").textContent = initial;
  document.getElementById("social-image-state").textContent = image ? "Social image URL set" : "Social image placeholder";

  for (const prefix of ["search", "social"]) {
    document.getElementById(prefix + "-domain").textContent = domain;
    document.getElementById(prefix + "-title").textContent = title || "Your page title";
    document.getElementById(prefix + "-description").textContent = description || "Your meta description will appear here.";
  }

  tags.value = htmlTags(title, description, canonical, image);
  copyButton.disabled = !tags.value;
  downloadButton.disabled = !tags.value;
  exportStatus.textContent = "";
  saveDraft(values);
}

for (const button of modeButtons) {
  button.addEventListener("click", () => {
    for (const option of modeButtons) option.setAttribute("aria-pressed", String(option === button));
    document.getElementById("search-preview").hidden = button.dataset.mode !== "search";
    document.getElementById("social-preview").hidden = button.dataset.mode !== "social";
  });
}

editor.addEventListener("input", render);
editor.addEventListener("submit", (event) => event.preventDefault());
document.getElementById("example").addEventListener("click", () => {
  fill(example);
  render();
  fields.title.focus();
});

copyButton.addEventListener("click", async () => {
  const content = tags.value;
  try {
    await navigator.clipboard.writeText(content);
    exportStatus.textContent = "Tags copied.";
  } catch {
    tags.focus();
    tags.select();
    exportStatus.textContent = "Tags selected. Use your device’s copy command.";
  }
});

downloadButton.addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([tags.value], { type: "text/html;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "page-metadata.html";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  exportStatus.textContent = "Metadata HTML downloaded.";
});

fill(readDraft());
render();
