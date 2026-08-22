"use strict";

const CATALOG_URL = "data/prompt_catalog.json";
const ROUTES_URL = "data/business_paths.json";
const SOURCES_URL = "data/business_sources.json";
const RAW_BASE = "https://raw.githubusercontent.com/dinatalediego/prompt-maestros/feature/business-wayfinding-vercel/";
const GITHUB_BLOB = "https://github.com/dinatalediego/prompt-maestros/blob/feature/business-wayfinding-vercel/";

const state = {
  items: [],
  routes: [],
  sources: [],
  type: "Todos",
  query: "",
  businessTopic: "Todos",
  sourceKind: "Todos",
  sourceQuery: "",
  activeRoute: null,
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
  routeSigns: document.querySelector("#route-signs"),
  routeDetail: document.querySelector("#route-detail"),
  businessCatalog: document.querySelector("#business-catalog"),
  businessTopicFilters: document.querySelector("#business-topic-filters"),
  businessCount: document.querySelector("#business-count"),
  sourceCatalog: document.querySelector("#source-catalog"),
  sourceFilters: document.querySelector("#source-filters"),
  sourceSearch: document.querySelector("#source-search"),
};

function escapeHtml(value) {
  return String(value ?? "")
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
      flushList(); flushTable();
      if (code) { out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`); codeLines = []; }
      code = !code; continue;
    }
    if (code) { codeLines.push(raw); continue; }
    if (/^\|.*\|$/.test(line.trim())) { flushList(); tableRows.push(line.trim().slice(1, -1).split("|")); continue; }
    flushTable();
    if (!line.trim()) { flushList(); continue; }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) { flushList(); const level = heading[1].length; out.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`); continue; }
    if (line.startsWith("> ")) { flushList(); out.push(`<blockquote>${inlineMarkdown(line.slice(2))}</blockquote>`); continue; }
    const unordered = line.match(/^[-*]\s+(.+)$/), ordered = line.match(/^\d+\.\s+(.+)$/);
    if (unordered || ordered) {
      const type = ordered ? "ol" : "ul", item = (ordered || unordered)[1];
      if (!list || list.type !== type) flushList(); if (!list) list = { type, items: [] }; list.items.push(item); continue;
    }
    flushList(); out.push(`<p>${inlineMarkdown(line)}</p>`);
  }
  flushList(); flushTable(); if (code && codeLines.length) out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  return out.join("\n");
}

function promptById(id) { return state.items.find((item) => item.id === id); }
function types() { return ["Todos", ...Array.from(new Set(state.items.map((item) => item.type)))]; }
function buttonFilter(label, active, onClick) { const button = document.createElement("button"); button.type = "button"; button.className = `filter${active ? " active" : ""}`; button.textContent = label; button.addEventListener("click", onClick); return button; }
function renderFilters() { els.filters.replaceChildren(...types().map((type) => buttonFilter(type, state.type === type, () => { state.type = type; renderFilters(); renderCatalog(); }))); }
function visibleItems() { const q = state.query.trim().toLowerCase(); return state.items.filter((item) => { const typeOk = state.type === "Todos" || item.type === state.type; const haystack = `${item.title} ${item.question} ${item.type} ${(item.tags || []).join(" ")} ${item.topic || ""} ${item.stage || ""}`.toLowerCase(); return typeOk && (!q || haystack.includes(q)); }); }
function renderCatalog() { const items = visibleItems(); if (!items.length) { els.catalog.innerHTML = '<article class="catalog-card"><small>Sin resultados</small><h3>Prueba otra pregunta.</h3><p>El Atelier no encontró una pieza con esos filtros.</p></article>'; return; } els.catalog.replaceChildren(...items.map((item) => { const card = document.createElement("article"); card.className = "catalog-card"; card.innerHTML = `<small>${escapeHtml(item.type)}</small><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.question)}</p><div class="tags">${(item.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div><button class="catalog-open" type="button" aria-label="Abrir ${escapeHtml(item.title)}">Abrir</button>`; card.querySelector("button").addEventListener("click", () => openDocument(item.path, item)); return card; })); }
function businessItems() { return state.items.filter((item) => String(item.type).startsWith("Negocios")); }
function renderBusinessFilters() { const topics = ["Todos", ...Array.from(new Set(businessItems().map((item) => item.topic).filter(Boolean)))]; els.businessTopicFilters.replaceChildren(...topics.map((topic) => buttonFilter(topic, state.businessTopic === topic, () => { state.businessTopic = topic; renderBusinessFilters(); renderBusinessCatalog(); }))); }
function renderBusinessCatalog() { const items = businessItems().filter((item) => state.businessTopic === "Todos" || item.topic === state.businessTopic); els.businessCount.textContent = String(items.length); els.businessCatalog.replaceChildren(...items.map((item) => { const card = document.createElement("article"); card.className = "business-card"; card.innerHTML = `<header><span>${escapeHtml(item.stage || item.type)}</span><i>${escapeHtml(item.topic || "Negocios")}</i></header><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.question)}</p><footer><small>${escapeHtml(item.level || "Ruta")}</small><button type="button">Abrir prompt →</button></footer>`; card.querySelector("button").addEventListener("click", () => openDocument(item.path, item)); return card; })); }
function renderRoutes() { els.routeSigns.replaceChildren(...state.routes.map((route) => { const button = document.createElement("button"); button.type = "button"; button.className = `route-sign${state.activeRoute === route.id ? " active" : ""}`; button.setAttribute("aria-pressed", String(state.activeRoute === route.id)); button.innerHTML = `<span class="route-icon" aria-hidden="true">${escapeHtml(route.icon)}</span><small>${escapeHtml(route.persona)}</small><strong>${escapeHtml(route.title)}</strong><p>${escapeHtml(route.short)}</p>`; button.addEventListener("click", () => { state.activeRoute = route.id; renderRoutes(); renderRouteDetail(route); }); return button; })); }
function renderRouteDetail(route) { const steps = route.prompts.map(promptById).filter(Boolean); els.routeDetail.innerHTML = `<div class="route-detail-head"><div><p class="eyebrow">Ruta · ${escapeHtml(route.persona)}</p><h3>${escapeHtml(route.title)}</h3><p>${escapeHtml(route.short)}</p></div><div class="route-outcome"><strong>Salida esperada</strong><br />${escapeHtml(route.outcome)}</div></div><div class="route-steps">${steps.map((item, index) => `<article class="route-step"><b>PASO ${String(index + 1).padStart(2, "0")}</b><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.question)}</p><button type="button" data-prompt-id="${escapeHtml(item.id)}">Abrir prompt →</button></article>`).join("")}</div><p class="route-gate"><strong>Gate antes de seguir:</strong> ${escapeHtml(route.checkpoint)}</p>`; els.routeDetail.querySelectorAll("[data-prompt-id]").forEach((button) => button.addEventListener("click", () => { const item = promptById(button.dataset.promptId); if (item) openDocument(item.path, item); })); }
function sourceKinds() { return ["Todos", ...Array.from(new Set(state.sources.map((item) => item.kind)))]; }
function renderSourceFilters() { els.sourceFilters.replaceChildren(...sourceKinds().map((kind) => buttonFilter(kind, state.sourceKind === kind, () => { state.sourceKind = kind; renderSourceFilters(); renderSources(); }))); }
function visibleSources() { const q = state.sourceQuery.trim().toLowerCase(); return state.sources.filter((source) => { const kindOk = state.sourceKind === "Todos" || source.kind === state.sourceKind; const haystack = `${source.title} ${source.publisher} ${source.topic} ${source.signal} ${source.why}`.toLowerCase(); return kindOk && (!q || haystack.includes(q)); }); }
function renderSources() { const items = visibleSources(); if (!items.length) { els.sourceCatalog.innerHTML = '<article class="source-card"><span class="source-kind">Sin resultados</span><h3>Prueba otra fuente o tópico.</h3></article>'; return; } els.sourceCatalog.replaceChildren(...items.map((source) => { const card = document.createElement("article"); card.className = "source-card"; card.innerHTML = `<header><span class="source-kind">${escapeHtml(source.kind)}</span><span class="source-topic">${escapeHtml(source.topic)}</span></header><h3>${escapeHtml(source.title)}</h3><span class="publisher">${escapeHtml(source.publisher)}</span><p>${escapeHtml(source.why)}</p><div class="source-signal">Señal de procedencia · ${escapeHtml(source.signal)}</div><a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">Abrir fuente original ↗</a>`; return card; })); }
function metadataForPath(path) { return state.items.find((item) => item.path === path) || { type: "Documento", title: path.split("/").pop() }; }
async function openDocument(path, meta = metadataForPath(path)) {
  const allowed = new Set(state.items.map((item) => item.path).concat(["wiki/05-rubrica-calidad.md", "wiki/07-senaletica-negocios.md", "wiki/08-canon-fuentes-negocios.md", "wiki/09-business-prompt-engineering.md", "prompts/master/vision-a-sistema.md", "examples/arte-museo-vivo.md", "examples/business-growth-os.md"])); if (!allowed.has(path)) return;
  els.readerType.textContent = meta.type || "Documento"; els.readerTitle.textContent = meta.title || path; els.readerContent.innerHTML = "<p>Cargando documento…</p>"; els.readerSource.href = `${GITHUB_BLOB}${path}`; if (!els.reader.open) els.reader.showModal();
  try { const response = await fetch(`${RAW_BASE}${path}`); if (!response.ok) throw new Error(`HTTP ${response.status}`); els.readerContent.innerHTML = renderMarkdown(await response.text()); } catch (error) { els.readerContent.innerHTML = `<h2>No se pudo abrir el documento</h2><p>${escapeHtml(error.message || error)}</p>`; }
}
async function init() { try { const [catalogResponse, routesResponse, sourcesResponse] = await Promise.all([fetch(CATALOG_URL), fetch(ROUTES_URL), fetch(SOURCES_URL)]); for (const response of [catalogResponse, routesResponse, sourcesResponse]) if (!response.ok) throw new Error(`HTTP ${response.status}`); state.items = await catalogResponse.json(); state.routes = await routesResponse.json(); state.sources = await sourcesResponse.json(); renderFilters(); renderCatalog(); renderBusinessFilters(); renderBusinessCatalog(); renderRoutes(); renderSourceFilters(); renderSources(); } catch (error) { console.error("No se pudo cargar el Atelier", error); els.catalog.innerHTML = `<article class="catalog-card"><small>Error</small><h3>Atelier no disponible</h3><p>Sirve el repositorio por HTTP. ${escapeHtml(error.message || error)}</p></article>`; } }
els.search.addEventListener("input", (event) => { state.query = event.target.value; renderCatalog(); });
els.sourceSearch.addEventListener("input", (event) => { state.sourceQuery = event.target.value; renderSources(); });
els.readerClose.addEventListener("click", () => els.reader.close());
els.reader.addEventListener("click", (event) => { if (event.target === els.reader) els.reader.close(); });
els.openMaster.addEventListener("click", () => openDocument("prompts/master/vision-a-sistema.md", { type: "Prompt Maestro", title: "De visión profunda a sistema vivo" }));
document.querySelectorAll("[data-open-doc]").forEach((button) => button.addEventListener("click", () => openDocument(button.dataset.openDoc)));
init();
