const icons = {
  chevron: ["XX....", ".XX...", "..XX..", "...XX.", "..XX..", ".XX...", "XX...."],
  magnifier: ["..XXXX.....", ".X....X....", "X......X...", "X......X...", "X......X...", "X......X...", ".X....X....", "..XXXX.X...", ".......XX..", "........XX.", ".........XX"],
  network: ["XX.......XX", "XX.......XX", "..X.....X..", "...X...X...", "....XXX....", "....XXX....", "....XXX....", "...X...X...", "..X.....X..", "XX.......XX", "XX.......XX"],
  terminal: ["XXXXXXXXXXX", "X.X.X.....X", "XXXXXXXXXXX", "X.........X", "X.X.......X", "X..X......X", "X.X..XXX..X", "X.........X", "XXXXXXXXXXX"],
  prompt: ["X..........", ".X.........", "..X........", "...X.......", "..X........", ".X.........", "X....XXXXX."],
  shield: ["XXXXXXXXXXX", "X.........X", "X.......X.X", "X......X..X", "X.X...X...X", "X..X.X....X", "X...X.....X", ".X.......X.", "..X.....X..", "...X...X...", "....X.X....", ".....X....."],
};

function drawIcon(svg) {
  const rows = icons[svg.dataset.px];
  svg.setAttribute("viewBox", `0 0 ${rows[0].length} ${rows.length}`);

  let rects = "";
  rows.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      if (cell === "X") rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;
    });
  });
  svg.innerHTML = rects;
}

document.querySelectorAll("svg[data-px]").forEach(drawIcon);

const MY_IP = "10.0.0.7";
const HTB_URL = "https://profile.hackthebox.com/profile/019db9ef-489e-7300-b6b0-f9cf27bdef82";

const protoColors = {
  ALERT: "--p-alert",
  DNS: "--p-dns",
  HTTP: "--p-http",
  TLS: "--p-tls",
  SSH: "--p-ssh",
  X509: "--p-x509",
  SMTP: "--p-smtp",
};

const tags = (...items) => items.map((item) => `<span class="tg">${item}</span>`).join("");
const link = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
const certLink = (file) => link(`certificates/${file}.pdf`, "view certificate (PDF) ↗");

const cert = (title, file, issued, extra = []) => ({
  proto: "X509",
  src: "cisco.netacad",
  dst: MY_IP,
  keywords: `certs certificate ${title.toLowerCase()}`,
  info: `Certificate  CN=${title}, O=Cisco Networking Academy`,
  title,
  fields: [["Certificate", [
    ["Subject", "Meirambek Mekenuly"],
    ["Issuer", "Cisco Networking Academy · Astana IT University"],
    ["Issued", issued],
    ...extra,
    ["File", certLink(file)],
  ]]],
});

const packets = [
  {
    proto: "ALERT", src: "ids.local", dst: "recruiter",
    keywords: "status internship hire alert",
    info: "[EXPERT] Open to SOC / Security Analyst internship",
    title: "Open to internship",
    fields: [["Expert Info", [
      ["Severity", "Note"],
      ["Message", "Subject is actively looking for a SOC / Security Analyst internship"],
      ["Action", '<a href="#" class="to-contact">jump to contact packet →</a>'],
    ]]],
  },
  {
    proto: "DNS", src: "recruiter", dst: MY_IP,
    keywords: "whoami intro name",
    info: "Standard query response  A whoami → Meirambek Mekenuly",
    title: "whoami",
    fields: [["Answers", [
      ["Name", "Meirambek Mekenuly"],
      ["Role", "Cybersecurity Student · SOC / Blue Team"],
      ["Location", "Astana, Kazakhstan"],
      ["University", "Astana IT University · 3rd year"],
    ]]],
  },
  {
    proto: "HTTP", src: MY_IP, dst: "recruiter",
    keywords: "about bio",
    info: "GET /about  HTTP/1.1  200 OK  (text/plain)",
    title: "About",
    text: "I dig into logs and network traffic to find what doesn't belong — and figure out how to detect it next time. I train on HackTheBox, work with Splunk, ELK and Wazuh, and use Python to automate the repetitive parts of security work.",
  },
  {
    proto: "TLS", src: MY_IP, dst: "siem.local",
    keywords: "skills siem splunk elk wazuh",
    info: "Application Data  skills.siem = [Splunk, ELK, Wazuh]",
    title: "SIEM & Monitoring",
    fields: [["Payload", [
      ["Area", "Log analysis, alert investigation, searches and dashboards"],
      ["Tools", tags("Splunk", "ELK", "Wazuh")],
    ]]],
  },
  {
    proto: "TLS", src: MY_IP, dst: "net.local",
    keywords: "skills network wireshark nmap",
    info: "Application Data  skills.network = [Wireshark, Nmap]",
    title: "Network Analysis",
    fields: [["Payload", [
      ["Area", "Traffic inspection, protocol analysis, scanning"],
      ["Tools", tags("Wireshark", "Nmap", "TCP/IP")],
    ]]],
  },
  {
    proto: "SSH", src: MY_IP, dst: "host.local",
    keywords: "skills systems linux windows python automation",
    info: "Encrypted session  skills.systems = [Linux, Windows, Python]",
    title: "Systems & Automation",
    fields: [["Payload", [
      ["Systems", "Administration, hardening, endpoint events " + tags("Linux", "Windows")],
      ["Automation", "Log parsing and security scripts " + tags("Python")],
    ]]],
  },
  {
    proto: "HTTP", src: MY_IP, dst: "hackthebox.com",
    keywords: "labs htb hackthebox practice",
    info: "GET /profile  200 OK  → HackTheBox",
    title: "HackTheBox",
    fields: [["HackTheBox", [
      ["Focus", "Hands-on machines and challenges — seeing attacks from the inside"],
      ["Profile", link(HTB_URL, "open HTB profile ↗")],
    ]]],
  },
  cert("Ethical Hacker", "hacker", "16 Nov 2026", [["Serial", "873b8f4d-5d1b-4249-b651-dd88c0ca1570"]]),
  cert("CCNA: Introduction to Networks", "ccna", "13 Nov 2025"),
  cert("Cybersecurity Essentials", "essentials", "09 Feb 2025"),
  {
    proto: "SMTP", src: "recruiter", dst: MY_IP,
    keywords: "contact linkedin github",
    info: "MAIL FROM:<you>  RCPT TO:<meirambek>  — let's talk",
    title: "Contact",
    fields: [["Channels", [
      ["LinkedIn", link("https://www.linkedin.com/in/mekenuly/", "linkedin.com/in/mekenuly ↗")],
      ["GitHub", link("https://github.com/solqbek", "github.com/solqbek ↗")],
    ]]],
  },
];

const protoName = (proto) => (proto === "X509" ? "X.509" : proto);

const rowsEl = document.getElementById("rows");
const detailsEl = document.getElementById("details");
const hexEl = document.getElementById("hex");
const filterInput = document.getElementById("flt");
let selected = 0;

packets.forEach((packet, i) => {
  packet.no = i + 1;
  packet.time = (i * 0.137 + 0.0042).toFixed(6);
  packet.len = 60 + packet.info.length * 3;

  const row = document.createElement("tr");
  row.tabIndex = 0;
  row.innerHTML = `
    <td>${packet.no}</td>
    <td class="col-t">${packet.time}</td>
    <td class="col-s">${packet.src}</td>
    <td class="col-d">${packet.dst}</td>
    <td><span class="proto" style="--c: var(${protoColors[packet.proto]})">${protoName(packet.proto)}</span></td>
    <td class="col-l">${packet.len}</td>
    <td class="info">${packet.info}</td>`;

  row.addEventListener("click", () => select(i));
  row.addEventListener("keydown", (e) => {
    if (e.key === "Enter") select(i);
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;

    e.preventDefault();
    const visible = visiblePackets();
    const next = visible[visible.indexOf(i) + (e.key === "ArrowDown" ? 1 : -1)];
    if (next !== undefined) {
      select(next);
      packets[next].row.focus();
    }
  });

  packet.row = row;
  rowsEl.appendChild(row);
});

function visiblePackets() {
  return packets.map((p, i) => (p.row.hidden ? -1 : i)).filter((i) => i >= 0);
}

function select(i) {
  selected = i;
  packets.forEach((p) => p.row.classList.remove("sel"));

  const packet = packets[i];
  packet.row.classList.add("sel");

  let html = `
    <p class="kicker">Frame ${packet.no} · ${packet.len} bytes · ${packet.src} → ${packet.dst} · ${protoName(packet.proto)}</p>
    <h3>${packet.title}</h3>`;

  if (packet.text) {
    html += `<details open><summary>Payload (text/plain)</summary><p class="f text">${packet.text}</p></details>`;
  }

  (packet.fields || []).forEach(([group, rows]) => {
    const items = rows.map(([key, value]) => `<div class="f"><b>${key}:</b> ${value}</div>`).join("");
    html += `<details open><summary>${group}</summary>${items}</details>`;
  });

  detailsEl.innerHTML = html;

  const contactLink = detailsEl.querySelector(".to-contact");
  if (contactLink) {
    contactLink.addEventListener("click", (e) => {
      e.preventDefault();
      filterInput.value = "";
      applyFilter();
      const contact = packets.findIndex((p) => p.proto === "SMTP");
      select(contact);
      packets[contact].row.scrollIntoView({ block: "nearest" });
    });
  }

  renderHex(packet.title + " | " + (packet.text || packet.info));
}

function renderHex(str) {
  const bytes = Array.from(new TextEncoder().encode(str)).slice(0, 160);
  let out = "";

  for (let offset = 0; offset < bytes.length; offset += 16) {
    const chunk = bytes.slice(offset, offset + 16);
    const hex = chunk.map((b) => b.toString(16).padStart(2, "0")).join(" ").padEnd(47, " ");
    const ascii = chunk
      .map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : "."))
      .join("")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;");

    out += `<span class="o">${offset.toString(16).padStart(4, "0")}</span>  ${hex}  <span class="a">${ascii}</span>\n`;
  }

  hexEl.innerHTML = out;
}

function applyFilter() {
  const query = filterInput.value.trim().toLowerCase();
  const words = query.split(/\s+/).map((w) => w.replace(/s$/, ""));
  let shown = 0;

  packets.forEach((p) => {
    const haystack = `${p.keywords} ${p.proto} ${p.info}`.toLowerCase();
    const match = !query || words.every((w) => haystack.includes(w));
    p.row.hidden = !match;
    if (match) shown++;
  });

  filterInput.classList.toggle("bad", shown === 0);
  document.getElementById("empty").style.display = shown ? "none" : "block";
  document.getElementById("count").textContent = `Packets: ${packets.length} · Displayed: ${shown}`;
  document.querySelectorAll(".qf button").forEach((btn) => btn.classList.toggle("on", btn.dataset.q === query));

  const visible = visiblePackets();
  if (visible.length && !visible.includes(selected)) select(visible[0]);
}

filterInput.addEventListener("input", applyFilter);
document.querySelectorAll(".qf button").forEach((btn) => {
  btn.addEventListener("click", () => {
    filterInput.value = btn.dataset.q;
    applyFilter();
  });
});

applyFilter();
select(0);

const tickerItems = packets
  .map((p) => `<span><em style="color: var(${protoColors[p.proto]})">${protoName(p.proto)}</em>${p.info}</span>`)
  .join("");
document.getElementById("ticker").innerHTML = tickerItems + tickerItems;

const smtpLines = [
  ["s", "220 mekenuly.dev ESMTP ready"],
  ["c", "EHLO recruiter.company"],
  ["s", "250 Hello, nice to meet you"],
  ["c", "MAIL FROM:<you@company.com>"],
  ["s", "250 OK"],
  ["c", "RCPT TO:<meirambek>"],
  ["s", "250 Accepted — open to SOC internships"],
  ["c", "DATA"],
  ["d", "Subject: Let's talk about an internship"],
  ["s", "354 Waiting for your message_"],
];

const smtpEl = document.getElementById("smtp");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let smtpStarted = false;

async function typeSmtp() {
  if (smtpStarted) return;
  smtpStarted = true;

  for (const [type, text] of smtpLines) {
    const line = document.createElement("div");
    line.className = type;
    smtpEl.appendChild(line);

    const prefix = type === "c" ? "> " : type === "d" ? "  " : "< ";
    if (reducedMotion) {
      line.textContent = prefix + text;
      continue;
    }

    for (const ch of prefix + text) {
      line.textContent += ch;
      await sleep(18);
    }
    await sleep(220);
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    if (entry.target.id === "smtp") typeSmtp();
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll(".rv").forEach((el) => observer.observe(el));

document.getElementById("yr").textContent = new Date().getFullYear();
