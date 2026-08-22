"use strict";

const CATALOG_URL = "data/prompt_catalog.json";
const GITHUB_BLOB = "https://github.com/dinatalediego/prompt-maestros/blob/main/";

const state = {
  items: [],
  type: "Todos",
  query: "",
};

const els = {
  catalog: document.querySelector("#catalog"),
  filters: document.querySelector("#filters"),
  search: document.querySelector("#search"),
  reader: document.querySelector("#reader"),
  readerType: document.querySelector("#reader-type"),
  readerTitle: document.querySelector("#reader-title"),
  readerContent: document.querySelector("#reader-content"),
  readerSource: document.querySelector("#reader-source"),
  readerClose: document.querySelector("#reader-close"),
  openMaster: document.querySelector("#open-master"),
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function inlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const out = [];
  let list = null;
  let code = false;
  let codeLines = [];
  let tableRows = [];

  function flushList() {
    if (!list) return;
    out.push(`<${list.type}>${list.items.map((item) => `<li>${inlineMarkdown(item)}</li>`).join("")}</${list.type}>`);
    list = null;
  }

  function flushTable() {
    if (!tableRows.length) return;
    const [header, separator, ...body] = tableRows;
    if (separator && separator.every((cell) => /^:?-{3,}:?$/.test(cell.trim()))) {
      out.push(`<table><thead><tr>${header.map((cell) => `<th>${inlineMarkdown(cell.trim())}</th>`).join("")}</tr></thead><tbody>${body.map((row) => `<tr>${row.map((cell) => `<td>${inlineMarkdown(cell.trim())}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
    } else {
      tableRows.forEach((row) => out.push(`<p>${inlineMarkdown(row.join(" | "))}</p>`));
    }
    tableRows = [];
  }

  for (const raw of lines) {
    const line = raw.trimEnd();

    if (line.startsWith("```")) {
      flushList();
      flushTable();
      if (code) {
        out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        codeLines = [];
      }
      code = !code;
      continue;
    }
    if (code) {
      codeLines.push(raw);
      continue;
    }

    if (/^\|.*\|$/.test(line.trim())) {
      flushList();
      tableRows.push(line.trim().slice(1, -1).split("|"));
      continue;
    }
    flushTable();

    if (!line.trim()) {
      flushList();
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushList();
      const level = heading[1].length;
      out.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      continue;
    }

    if (line.startsWith("> ")) {
      flushList();
      out.push(`<blockquote>${inlineMarkdown(line.slice(2))}</blockquote>`);
      continue;
    }

    const unordered = line.match(/^[-*]\s+(.+)$/);
    const ordered = line.match(/^\d+\.\s+(.+)$/);
    if (unordered || ordered) {
      const type = ordered ? "ol" : "ul";
      const item = (ordered || unordered)[1];
      if (!list || list.type !== type) flushList();
      if (!list) list = { type, items: [] };
      list.items.push(item);
      continue;
    }

    flushList();
    out.push(`<p>${inlineMarkdown(line)}</p>`);
  }

  flushList();
  flushTable();
  if (code && codeLines.length) out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  return out.join("\n");
}

function types() {
  return ["Todos", ...Array.from(new Set(state.items.map((item) => item.type)))];
}

function renderFilters() {
  els.filters.replaceChildren(...types().map((type) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter${state.type === type ? " active" : ""}`;
    button.textContent = type;
    button.addEventListener("click", () => {
      state.type = type;
      renderFilters();
      renderCatalog();
    });
    return button;
  }));
}

function visibleItems() {
  const q = state.query.trim().toLowerCase();
  return state.items.filter((item) => {
    const typeOk = state.type === "Todos" || item.type === state.type;
    const haystack = `${item.title} ${item.question} ${item.type} ${item.tags.join(" ")}`.toLowerCase();
    return typeOk && (!q || haystack.includes(q));
  });
}

function renderCatalog() {
  const items = visibleItems();
  if (!items.length) {
    els.catalog.innerHTML = '<article class="catalog-card"><small>Sin resultados</small><h3>Prueba otra pregunta.</h3><p>El Atelier no encontró una pieza con esos filtros.</p></article>';
    return;
  }

  els.catalog.replaceChildren(...items.map((item) => {
    const card = document.createElement("article");
    card.className = "catalog-card";
    card.innerHTML = `
      <small>${escapeHtml(item.type)}</small>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.question)}</p>
      <div class="tags">${item.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      <button class="catalog-open" type="button" aria-label="Abrir ${escapeHtml(item.title)}">Abrir</button>`;
    card.querySelector("button").addEventListener("click", () => openDocument(item.path, item));
    return card;
  }));
}

function metadataForPath(path) {
  return state.items.find((item) => item.path === path) || { type: "Documento", title: path.split("/").pop() };
}

async function openDocument(path, meta = metadataForPath(path)) {
  const allowed = new Set(state.items.map((item) => item.path).concat([
    "wiki/05-rubrica-calidad.md",
    "prompts/master/vision-a-sistema.md",
    "examples/arte-museo-vivo.md",
  ]));
  if (!allowed.has(path)) return;

  els.readerType.textContent = meta.type || "Documento";
  els.readerTitle.textContent = meta.title || path;
  els.readerContent.innerHTML = "<p>Cargando documento…</p>";
  els.readerSource.href = `${GITHUB_BLOB}${path}`;
  if (!els.reader.open) els.reader.showModal();

  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    els.readerContent.innerHTML = renderMarkdown(await response.text());
  } catch (error) {
    els.readerContent.innerHTML = `<h2>No se pudo abrir el documento</h2><p>${escapeHtml(error.message || error)}</p>`;
  }
}

async function init() {
  try {
    const response = await fetch(CATALOG_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.items = await response.json();
    renderFilters();
    renderCatalog();
  } catch (error) {
    console.error("No se pudo cargar el catálogo", error);
    els.catalog.innerHTML = `<article class="catalog-card"><small>Error</small><h3>Catálogo no disponible</h3><p>Sirve el repositorio por HTTP. ${escapeHtml(error.message || error)}</p></article>`;
  }
}

els.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderCatalog();
});
els.readerClose.addEventListener("click", () => els.reader.close());
els.reader.addEventListener("click", (event) => {
  if (event.target === els.reader) els.reader.close();
});
els.openMaster.addEventListener("click", () => openDocument("prompts/master/vision-a-sistema.md", { type: "Prompt Maestro", title: "De visión profunda a sistema vivo" }));
document.querySelectorAll("[data-open-doc]").forEach((button) => button.addEventListener("click", () => openDocument(button.dataset.openDoc)));

init();
