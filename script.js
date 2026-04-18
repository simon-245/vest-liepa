
let gameOver = false;
let score = 0;

const introText = `
Aastatel 1867–1873 vahetasid eesti kultuuriloo kaks olulist tegelast Friedrich Reinhold Kreutzwald ja Lydia Koidula omavahel kirju, millest on saanud üks eesti kirjandusloo huvitavamaid allikmaterjale.

Nendes kirjades käsitleti kirjandust, kultuuri ja isiklikku elu. See ei ole lihtsalt kirjavahetus — see on vaimne dialoog.

Sulle antakse katkend ühest kirjast ja kolm võimalikku vastust.

Sinu ülesanne ei ole ainult valida õiget vastust, vaid mõista tähendust.
`;

const center = document.getElementById("center");
const info = document.getElementById("info");
const scoreEl = document.getElementById("score");
const container = document.getElementById("optionsContainer");

const canvas = document.getElementById("linesCanvas");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

/* ---------------- INTRO ---------------- */

document.getElementById("introText").innerText = introText;

document.getElementById("startBtn").onclick = () => {
  document.getElementById("intro").style.display = "none";
  startGame();
};

/* ---------------- GAME START ---------------- */

function startGame() {
  loadLetters().then(letters => {
    window.dialogue = buildDialogueFromLetters(letters);
    renderNode(letters[0].id);
  });
}

/* ---------------- CSV ---------------- */

async function loadLetters() {
  const res = await fetch("letters.csv");
  const text = await res.text();

  const rows = text.trim().split("\n").slice(1);

  return rows.map(r => {
    const parts = r.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);

    return {
      id: parts[0].trim(),
      author: parts[1].trim(),
      date: parts[2].trim(),
      text: parts[3].replace(/"/g, "").trim()
    };
  });
}

/* ---------------- BUILD GRAPH ---------------- */

function buildDialogueFromLetters(letters) {
  const d = {};

  letters.forEach((l, i) => {
    d[l.id] = {
      text: `${l.author} (${l.date}): ${l.text}`,
      responses: letters.slice(i + 1, i + 4).map(x => x.id)
    };
  });

  return d;
}

/* ---------------- RENDER ---------------- */

function renderNode(id) {
  const node = dialogue[id];

  center.innerText = node.text;
  info.innerText = "";

  removeOptions();

  if (!node.responses) {
    gameOver = true;
    info.innerText = "End of archive. Score: " + score;
    return;
  }

  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;

  const radiusX = 300;
  const radiusY = 200;

  node.responses.forEach((rid, i) => {
    const r = dialogue[rid];

    const angle = (i / node.responses.length) * Math.PI * 2;

    const x = cx + Math.cos(angle) * radiusX;
    const y = cy + Math.sin(angle) * radiusY;

    const div = document.createElement("div");
    div.className = "option";
    div.innerText = r.text;

    div.style.left = x + "px";
    div.style.top = y + "px";

    div.onclick = () => selectOption(rid);

    container.appendChild(div);
  });

  setTimeout(drawLines, 30);
}

/* ---------------- SELECT ---------------- */

function selectOption(id) {
  if (gameOver) return;

  const node = dialogue[id];

  score += node.correct ? 10 : -5;
  updateScore();

  renderNode(id);
}

/* ---------------- SCORE ---------------- */

function updateScore() {
  scoreEl.innerText = "Score: " + score;
}

/* ---------------- CLEAN ---------------- */

function removeOptions() {
  container.innerHTML = "";
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/* ---------------- LINES ---------------- */

function drawLines() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const c = center.getBoundingClientRect();
  const cx = c.left + c.width / 2;
  const cy = c.top + c.height / 2;

  document.querySelectorAll(".option").forEach(opt => {
    const r = opt.getBoundingClientRect();

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(r.left + r.width / 2, r.top + r.height / 2);
    ctx.strokeStyle = "#777";
    ctx.stroke();
  });
}