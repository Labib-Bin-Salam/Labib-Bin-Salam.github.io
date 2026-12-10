const skills = ["SQL","Python","Excel","Tableau","Power BI","Data visualisation","Stakeholders management"];

const tagHTML = arr => arr.length ? `<div class="tags">${arr.map(t => `<span class="tag">${t}</span>`).join("")}</div>` : "";

document.getElementById("skills").innerHTML = skills.map(s => `<span class="tag">${s}</span>`).join("");

document.getElementById("grid").innerHTML = projects.map((p, i) => `
  <button class="project" data-i="${i}">
    ${thumbHTML(p)}
    <div class="body">
      <h3>${p.title}</h3>
      ${tagHTML(p.tags)}
      <p>${p.short}</p>
      <span class="more">Read more →</span>
    </div>
  </button>`).join("");


function thumbHTML(p) {
  return p.thumbImg
    ? `<div class="thumb has-img" style="background:${p.bg}"><img src="${p.thumbImg}" alt="" loading="lazy"></div>`
    : `<div class="thumb" style="background:${p.bg}">${p.thumb}</div>`;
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
