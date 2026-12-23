const catalog = document.getElementById("catalog");

function card(site, index) {
  const linked = Boolean(site.url);
  const el = document.createElement(linked ? "a" : "article");
  el.className = linked ? "card" : "card card-static";
  if (linked) {
    el.href = site.url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  }

  const preview = document.createElement("span");
  preview.className = "preview";

  if (site.preview) {
    const img = document.createElement("img");
    img.src = site.preview;
    img.alt = "";
    img.loading = index < 3 ? "eager" : "lazy";
    preview.appendChild(img);
  } else {
    preview.classList.add("preview-empty");
    const placeholder = document.createElement("span");
    placeholder.className = "preview-placeholder";
    placeholder.textContent = "No screenshot yet";
    preview.appendChild(placeholder);
  }

  const body = document.createElement("span");
  body.className = "card-body";

  const row = document.createElement("span");
  row.className = "card-row";

  const title = document.createElement("span");
  title.className = "title";
  title.textContent = site.name;
  row.appendChild(title);

  if (site.status) {
    const status = document.createElement("span");
    status.className = "status";
    status.textContent = site.status;
    row.appendChild(status);
  }

  body.appendChild(row);

  if (site.host) {
    const host = document.createElement("span");
    host.className = "host";
    host.textContent = site.host;
    body.appendChild(host);
  }

  el.append(preview, body);
  return el;
}

catalog.replaceChildren(...window.SITES.map((site, index) => card(site, index)));
