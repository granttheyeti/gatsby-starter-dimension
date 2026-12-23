const catalog = document.getElementById("catalog");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const filters = document.getElementById("filters");
const count = document.getElementById("site-count");

let activeFilter = "all";

function matches(site, query) {
  if (activeFilter !== "all" && site.category !== activeFilter) return false;
  if (!query) return true;
  const haystack = [site.name, site.blurb, site.host, site.category]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function card(site, index) {
  const article = document.createElement("article");
  article.className = "card";

  const preview = document.createElement("a");
  preview.className = "preview";
  preview.href = site.url;
  preview.target = "_blank";
  preview.rel = "noopener noreferrer";
  preview.setAttribute("aria-label", `Open ${site.name}`);

  const img = document.createElement("img");
  img.src = site.preview;
  img.alt = `${site.name} homepage`;
  img.loading = index < 2 ? "eager" : "lazy";
  preview.appendChild(img);

  const body = document.createElement("div");
  body.className = "card-body";

  const meta = document.createElement("div");
  meta.className = "meta";
  meta.innerHTML = `
    <span class="index">${String(index + 1).padStart(2, "0")}</span>
    <span class="category">${site.category}</span>
    ${site.access === "private" ? '<span class="badge">Private</span>' : ""}
  `;

  const title = document.createElement("h2");
  const titleLink = document.createElement("a");
  titleLink.href = site.url;
  titleLink.target = "_blank";
  titleLink.rel = "noopener noreferrer";
  titleLink.textContent = site.name;
  title.appendChild(titleLink);

  const blurb = document.createElement("p");
  blurb.className = "blurb";
  blurb.textContent = site.blurb;

  const foot = document.createElement("div");
  foot.className = "card-foot";

  const host = document.createElement("a");
  host.className = "host";
  host.href = site.url;
  host.target = "_blank";
  host.rel = "noopener noreferrer";
  host.textContent = site.host;

  foot.appendChild(host);

  if (site.extra) {
    const extra = document.createElement("a");
    extra.className = "extra";
    extra.href = site.extra.url;
    extra.target = "_blank";
    extra.rel = "noopener noreferrer";
    extra.textContent = site.extra.label;
    foot.appendChild(extra);
  }

  body.append(meta, title, blurb, foot);
  article.append(preview, body);
  return article;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const visible = window.SITES.filter((site) => matches(site, query));

  catalog.replaceChildren(
    ...visible.map((site) => card(site, window.SITES.indexOf(site)))
  );
  empty.hidden = visible.length > 0;
  count.textContent = `${visible.length} site${visible.length === 1 ? "" : "s"}`;
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  for (const chip of filters.querySelectorAll("[data-filter]")) {
    const selected = chip === button;
    chip.classList.toggle("is-active", selected);
    chip.setAttribute("aria-selected", selected ? "true" : "false");
  }
  render();
});

search.addEventListener("input", render);

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== search) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === "Escape" && document.activeElement === search) {
    search.value = "";
    search.blur();
    render();
  }
});

render();
