// data.js の内容をページに描画するスクリプト。
// 通常は編集不要です。内容を変えたいときは data.js を直してください。

function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text != null) e.textContent = text;
  return e;
}

function renderHeader(current) {
  const header = document.querySelector("header .header-inner");
  if (!header) return;
  const name = el("a", "site-name", SITE.name);
  name.href = "index.html";
  header.appendChild(name);
  const nav = el("nav");
  const pages = [
    ["index.html", "トップ"],
    ["projects.html", "プロジェクト"],
    ["about.html", "About"],
  ];
  for (const [href, label] of pages) {
    const a = el("a", href === current ? "current" : "", label);
    a.href = href;
    nav.appendChild(a);
  }
  header.appendChild(nav);
}

function renderFooter() {
  const footer = document.querySelector("footer .footer-inner");
  if (footer) footer.textContent = SITE.footer;
}

function projectItem(p) {
  const li = el("li");
  if (p.link) {
    const a = el("a", "project-name", p.name);
    a.href = p.link;
    li.appendChild(a);
  } else {
    li.appendChild(el("span", "project-name", p.name));
  }
  if (p.description) li.appendChild(el("div", "project-desc", p.description));
  return li;
}

function renderBrand(brand, container, level) {
  const heading = el(level === 0 ? "h2" : "h3", "", brand.name);
  container.appendChild(heading);
  if (brand.description) container.appendChild(el("p", "muted", brand.description));

  if (brand.projects && brand.projects.length > 0) {
    const ul = el("ul", "project-list");
    for (const p of brand.projects) ul.appendChild(projectItem(p));
    container.appendChild(ul);
  } else if (brand.emptyMessage) {
    container.appendChild(el("p", "empty", brand.emptyMessage));
  }

  if (brand.children) {
    for (const child of brand.children) {
      const div = el("div", "brand-child");
      renderBrand(child, div, level + 1);
      container.appendChild(div);
    }
  }
}

function renderBrands(container) {
  for (const brand of SITE.brands) renderBrand(brand, container, 0);
}
