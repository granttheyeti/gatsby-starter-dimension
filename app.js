const catalog = document.getElementById("catalog");
const count = document.getElementById("site-count");

function card(site, index) {
  const link = document.createElement("a");
  link.className = "card";
  link.href = site.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const preview = document.createElement("span");
  preview.className = "preview";

  const img = document.createElement("img");
  img.src = site.preview;
  img.alt = "";
  img.loading = index < 3 ? "eager" : "lazy";
  preview.appendChild(img);

  const body = document.createElement("span");
  body.className = "card-body";

  const title = document.createElement("span");
  title.className = "title";
  title.textContent = site.name;

  const host = document.createElement("span");
  host.className = "host";
  host.textContent = site.host;

  body.append(title, host);
  link.append(preview, body);
  return link;
}

catalog.replaceChildren(...window.SITES.map((site, index) => card(site, index)));
count.textContent = `${window.SITES.length} sites`;
