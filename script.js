const skills = ["SQL","Python","Excel","Tableau","Power BI","Data visualisation","Stakeholders management"];

const experience = [
  { date:"2025", title:"IT Consultant (Data Specialist) at TRL", text:"As a IT consultant & Data Analyst, I delivered data-driven solutions to improve transportation safety, operational efficiency, and infrastructure performance across major UK transport sectors. My work included conducting fatigue detection analysis for Transport for London, contributing to trespass and suicide prevention strategies for Network Rail, and leading the calibration and optimization of smart motorway systems for National Highways to enhance traffic flow and reduce accident risks. I collaborated with the Department for Transport on projects aimed at advancing safety, policy compliance, and system integrity, while overseeing the SM CALO database migration to ensure system integrity, implementing collision-risk mitigation measures, and maintaining Highway Code compliance.",
    tags:["Python","SQL","Excel","Transportation safety analysis","Data-driven decision making","Traffic management systems","Smart motorway systems & optimization","Database migration & system integrity management","Risk assessment and collision-risk mitigation","Stakeholder collaboration (with government agencies)"] },
  { date:"01/2024 - 12/2024", title:"Data Analyst at Ninexs", text:"Created, maintained, and automated interactive business performance dashboards focused on sustainability, energy use, and compliance reporting within finance, health & safety domains, leveraging SQL and web scraping to access external data. Extracted and manipulated complex data using quantitative analytics to develop analytical models supporting Environmental Product Declaration (EPD) compliance and medical advisory integrations. Presented clear, data-driven insights and recommendations during collaborative reviews using PowerPoint, enabling collaborative decision-making among senior leaders in B2B sectors including healthcare, construction, and landscaping. Supported consistent delivery of scalable data products across business units aligned with evolving initiatives and challenges.", tags:[] },
  { date:"03/2023 - 07/2023", title:"Data Analyst at Rizwa Group", text:"I have experience collaborating with cross-functional teams to analyze customer behavior and product performance, utilizing complex data analysis to drive improved business outcomes. By leveraging Python, SQL, and data mining on large datasets, I identified key trends that led to a 15% increase in customer retention. I also developed models and dashboards using Excel, PowerPoint, and PowerBI to optimize revenue and profitability. Additionally, I partnered with stakeholders to refine data collection processes and ensure data quality, translating insights into actionable recommendations to enhance company performance and business culture.",
    tags:["SQL","Python","Tableau","Stakeholder Management","Power point","MS Word","Communication","Complex/Large Dataset"] },
  { date:"2021-2022", title:"CSI Student Ambassador at London South Bank University", text:"I optimized and automated data pipelines, ensuring accuracy and efficiency for civil engineering and transportation projects. Using SQL, Python, and Microsoft Word, I resolved data issues to minimize delays and processed large datasets for geographic analysis. I collaborated with engineers and project managers on pipeline upgrades, improving workflow and data processing.",
    tags:["Python","SQL","MS word","Stakeholder Management"] },
  { date:"2019-2023", title:"Project Management at Ashgar Digimentor", text:"Experienced in processing and reconciling vendor invoices using quantitative methods to ensure data accuracy. Skilled in interpreting data for global operations, particularly in insurance and manufacturing, to enhance operational efficiency. Proficient in SQL and Excel for developing reports and complex analysis methods that enhance operational efficiency. Demonstrated ability to manage projects independently, implement business strategies, and refine reporting techniques for international clients.",
    tags:["Excel","SQL","Jira","Gantt Chart","Client Management"] }
];

const education = [
  { date:"2021-2024", title:"BSc Information Technology", text:"Proficient in Python, SQL, and data visualisation tools like Tableau and Power BI for data reporting and system administration. Proven leadership and teamwork skills developed through active involvement with the university project, British Computer Society, Code Club, and Hackathons. Final year project: Designing and developing a crime analysis system with Web Scraping and EDA pipeline for National Highways Notable Modules – Object Oriented Programming, Data Mining and Big Data Analytics, Web Development and designing, System Administration and Maintenance, System Administration and Maintenance, ICT and Big Data Base.", tags:[] },
  { date:"2020-2021", title:"Information Technology Foundation Degree", text:"Key Skills gained: Core maths problem | General Computing | Depth knowledge of physics | Engineering Extra curricular.", tags:[] }
];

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

const renderItems = (id, list) => document.getElementById(id).innerHTML = list.map(e => `
  <div class="item">
    <span class="date">${e.date}</span>
    <h4>${e.title}</h4>
    <p>${e.text}</p>
    ${tagHTML(e.tags)}
  </div>`).join("");
renderItems("experience", experience);
renderItems("education", education);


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
