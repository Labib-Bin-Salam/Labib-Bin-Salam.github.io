const skills = ["SQL","Python","Excel","Tableau","Power BI","Data visualisation","Stakeholders management"];

const tagHTML = arr => arr.length ? `<div class="tags">${arr.map(t => `<span class="tag">${t}</span>`).join("")}</div>` : "";

document.getElementById("skills").innerHTML = skills.map(s => `<span class="tag">${s}</span>`).join("");

document.getElementById("grid").innerHTML = projects.map((p, i) => `
  <button class="project" data-i="${i}">
    ${thumbHTML(p)}
    <div class="body">
      <span class="num">${String(i + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}</span>
      <h3>${p.title}</h3>
      ${tagHTML(p.tags)}
      <p>${p.short}</p>
      <span class="more">Read more →</span>
    </div>
  </button>`).join("");

/* motion: count-up stats, scroll progress bar, cards fade in as they scroll into view */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-count]").forEach(el => {
  const target = el.dataset.count === "projects" ? projects.length : +el.dataset.count;
  if (calm) { el.textContent = target.toLocaleString("en-GB"); return; }
  const start = performance.now(), dur = 1400;
  const tick = now => {
    const t = Math.min((now - start) / dur, 1), eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased).toLocaleString("en-GB");
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});

const bar = document.querySelector(".progress");
const setProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener("scroll", setProgress, { passive: true });
addEventListener("resize", setProgress);
setProgress();

if (!calm && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".project").forEach(c => { c.classList.add("reveal"); io.observe(c); });
}


function thumbHTML(p) {
  return p.thumbImg
    ? `<div class="thumb has-img" style="background:${p.bg}"><img src="${p.thumbImg}" alt="" loading="lazy"${p.thumbPos ? ` style="object-position:${p.thumbPos}"` : ""}></div>`
    : `<div class="thumb ${p.thumbClass || ""}" style="background:${p.bg}">${p.thumb}</div>`;
}

const cap = c => c ? `<figcaption>${c}</figcaption>` : "";
function renderBlock(b) {
  if (b.h) return `<h5>${b.h}</h5>`;
  if (b.p) return `<p>${b.p}</p>`;
  if (b.ul) return `<ul>${b.ul.map(x => `<li>${x}</li>`).join("")}</ul>`;
  if (b.fig) return `<figure class="fig n${b.fig.length}">
    <div class="figrow">${b.fig.map(f => `<div>${f.label ? `<span class="sub">${f.label}</span>` : ""}<img src="${f.src}" alt="${b.cap.slice(0, 60)}" data-zoom></div>`).join("")}</div>${cap(b.cap)}</figure>`;
  if (b.table) return `<figure class="tbl"><div class="scroll"><table><thead><tr>${b.table.head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${
    b.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${cap(b.cap)}</figure>`;
  if (b.timeline) return `<figure><ol class="timeline">${b.timeline.map(t => `<li><b>${t[0]}</b><span>${t[1]}</span></li>`).join("")}</ol>${cap(b.cap)}</figure>`;
  if (b.steps) return `<figure><div class="steps">${b.steps.map(s => `<div class="step"><b>${s[0]}</b><p>${s[1]}</p><em>${s[2]}</em></div>`).join("")}</div>${cap(b.cap)}</figure>`;
  if (b.swot) return `<figure><div class="swot">${b.swot.map(q => `<div class="q"><small>${q[0]}</small><b>${q[1]}</b><ul>${q[2].map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>${cap(b.cap)}</figure>`;
  if (b.compare) return `<figure><div class="compare"><div><small>${b.compare[0]}</small><b>${b.compare[1]}</b></div><span>→</span><div class="after"><small>${b.compare[2]}</small><b>${b.compare[3]}</b></div></div>${cap(b.cap)}</figure>`;
  return "";
}

/* reflective summary as a plain text section */
document.getElementById("reflectionBody").innerHTML = `
  <h2>${reflection.title}</h2>
  ${reflection.blocks.map(renderBlock).join("")}`;

/* references list */
/* Each reference is split into author + year, the citation itself, an "Accessed" note and a compact link button,
   and the list is grouped under A–Z letters so it can be scanned. */
function splitRef(r) {
  let url = "", accessed = "";
  r = r.replace(/\s*Available at:\s*<a href="([^"]+)"[^>]*>[^<]*<\/a>/, (_, u) => { url = u; return ""; });
  r = r.replace(/\s*\(Accessed: ([^)]+)\)\.?/, (_, d) => { accessed = d; return ""; });
  const m = r.match(/^(.+?\(\d{4}[a-z]?\))\s*(.*)$/);
  return { who: m ? m[1] : "", rest: (m ? m[2] : r).replace(/[\s.]*$/, "."), url, accessed };
}
const linkLabel = u => u.includes("doi.org") ? "DOI" : new URL(u).hostname.replace(/^www\./, "");
const sortKey = r => r.replace(/<[^>]+>/g, "").replace(/^['‘]/, "").toUpperCase();
const groups = {};
references.forEach((r, i) => { const k = sortKey(r)[0]; (groups[k] = groups[k] || []).push({ r, n: i + 1 }); });

document.getElementById("referencesBody").innerHTML = `
  ${Object.keys(groups).map(letter => `
    <section class="ref-group">
      <h5 class="ref-letter">${letter}</h5>
      <ol class="ref-list">
        ${groups[letter].map(({ r, n }) => {
          const x = splitRef(r);
          return `<li class="ref-item">
            <span class="ref-num">${String(n).padStart(2, "0")}</span>
            <div class="ref-text">
              <p><b class="ref-who">${x.who}</b> ${x.rest}</p>
              ${x.url || x.accessed ? `<div class="ref-meta">
                ${x.url ? `<a class="ref-link" href="${x.url}" target="_blank" rel="noopener" title="${x.url}">${linkLabel(x.url)} <span aria-hidden="true">↗</span></a>` : ""}
                ${x.accessed ? `<span class="ref-acc">Accessed ${x.accessed}</span>` : ""}
              </div>` : ""}
            </div>
          </li>`;
        }).join("")}
      </ol>
    </section>`).join("")}`;

/* modal */
const modal = document.getElementById("modal");
const body = document.getElementById("modalBody");

function openProject(i) {
  const p = projects[i];
  body.innerHTML = `
    ${thumbHTML(p)}
    <div class="content">
      <span class="badge">${p.badge}</span>
      <h2>${p.title}</h2>
      ${tagHTML(p.tags)}
      ${p.blocks.map(renderBlock).join("")}
      <div class="modal-actions"><a href="#" data-close>Close</a></div>
    </div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
  modal.scrollTop = 0;
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
}

document.getElementById("grid").addEventListener("click", e => {
  const card = e.target.closest(".project");
  if (card) openProject(+card.dataset.i);
});
modal.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) { e.preventDefault(); closeModal(); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* click a figure to enlarge */
body.addEventListener("click", e => {
  const img = e.target.closest("img[data-zoom]");
  if (img) img.classList.toggle("zoomed");
});

/* Section menu: highlight the section in view */
(() => {
  const links = [...document.querySelectorAll('.sidenav a')];
  const ids = links.map(a => a.dataset.sec);
  const set = id => links.forEach(a => a.classList.toggle('on', a.dataset.sec === id));
  const update = () => {
    const y = window.innerHeight * 0.35;
    let current = ids[0];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= y) current = id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1];
    set(current);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
