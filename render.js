// data.jsを描画。任意項目がなくても止まらない。
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
const site=()=>(typeof SITE!=="undefined"&&SITE)||{};
const arr=x=>Array.isArray(x)?x:[];
const box=c=>typeof c==="string"?document.getElementById(c):c;
function renderHeader(current){
 const h=document.querySelector("header .header-inner");if(!h)return;
 if(!h.querySelector(".site-name")){
  const name=el("a","site-name",site().name||"Eniair Works");
  name.href="index.html";h.prepend(name);
 }
 let nav=h.querySelector("nav");
 if(!nav){
  nav=el("nav");
  for(const[href,label]of[["index.html","トップ"],["projects.html","プロジェクト"],["about.html","About"]]){
   const a=el("a","",label);a.href=href;nav.append(a);
  }
  h.append(nav);
 }
 for(const a of nav.querySelectorAll("a"))
  if(a.getAttribute("href")===current){a.classList.add("current");a.setAttribute("aria-current","page")}
}
function renderFooter(){
 const f=document.querySelector("footer .footer-inner");if(!f)return;
 const foot=f.closest("footer")||f;
 if(!foot.textContent.includes("©"))f.prepend(el("span","",site().footer||"© Eniair Works"));
 if(foot.querySelector("a"))return;
 const links=arr(site().links).filter(l=>l&&l.href&&l.label);
 if(!links.length)return;
 const nav=el("nav","footer-links");
 for(const l of links){
  const a=el("a","",l.label+(/^https?:/.test(l.href)?" ↗":""));
  a.href=l.href;nav.append(a);
 }
 f.append(nav);
}
function projectItem(p,brandLabel){
 const li=el("li"),head=el("div","project-head");
 if(p.link){
  const a=el("a","project-name",p.name||"");a.href=p.link;
  const ext=el("span","ext"," ↗");ext.setAttribute("aria-hidden","true");
  a.append(ext);head.append(a);
 }else head.append(el("span","project-name",p.name||""));
 if(p.status)head.append(el("span","status",p.status));
 for(const m of String(p.meta||"").split("/")){
  const t=m.trim();if(t)head.append(el("span","meta",t));
 }
 li.append(head);
 if(brandLabel)li.append(el("div","brand-label",brandLabel));
 if(p.description)li.append(el("div","project-desc",p.description));
 return li;
}
function collectFeatured(brands,path,out){
 for(const b of arr(brands)){
  if(!b)continue;
  const p=[...path,b.name||""];
  for(const pr of arr(b.projects))
   if(pr&&pr.featured)out.push([pr,p.length>1?p.join(" › "):""]);
  collectFeatured(b.children,p,out);
 }
 return out;
}
function renderFeatured(container){
 const c=box(container);if(!c)return;
 c.textContent="";
 const items=collectFeatured(site().brands,[],[]).slice(0,3);
 if(!items.length)return;
 const ul=el("ul","project-list featured-list");
 for(const[p,label]of items)ul.append(projectItem(p,label));
 c.append(ul);
}
function renderUpdates(container){
 const c=box(container);if(!c)return;
 c.textContent="";
 const items=arr(site().updates).filter(u=>u&&(u.date||u.text)).slice(0,4);
 if(!items.length)return;
 c.append(el("h2","","最近の更新"));
 const ul=el("ul","updates");
 for(const u of items){
  const li=el("li");
  if(u.date){const t=el("time","meta",u.date);t.dateTime=u.date;li.append(t)}
  li.append(el("span","",u.text||""));ul.append(li);
 }
 c.append(ul);
}
function renderBrand(brand,c,level){
 if(!brand)return;
 const projects=arr(brand.projects).filter(Boolean);
 const children=arr(brand.children).filter(Boolean);
 const heading=el(level?"h3":"h2","",brand.name||"");
 if(!projects.length&&!children.length){
  const row=el("div","brand-empty");
  row.append(heading,el("p","empty",brand.emptyMessage||"まだ空です。"));
  c.append(row);return;
 }
 c.append(heading);
 if(brand.description)c.append(el("p","",brand.description));
 if(projects.length){
  const ul=el("ul","project-list");
  for(const p of projects)ul.append(projectItem(p));
  c.append(ul);
 }
 for(const child of children){
  const div=el("div","brand-child");
  renderBrand(child,div,level+1);
  c.append(div);
 }
}
function renderBrands(container){
 const c=box(container);if(!c)return;
 c.textContent="";
 for(const b of arr(site().brands))renderBrand(b,c,0);
}
