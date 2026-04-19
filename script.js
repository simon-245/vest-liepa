let score = 0;
let current = "q1";
let gameOver = false;

const correctSound = new Audio("audio/correct.mp3");
const wrongSound = new Audio("audio/wrong.mp3");

correctSound.volume = 0.35;
wrongSound.volume = 0.25;

const center = document.getElementById("center");
const container = document.getElementById("optionsContainer");
const info = document.getElementById("info");
const scoreEl = document.getElementById("score");

const canvas = document.getElementById("linesCanvas");
const ctx = canvas.getContext("2d");

const endScreen = document.getElementById("endScreen");
const finalText = document.getElementById("finalText");

/* ---------- resize ---------- */
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

/* ---------- INTRO ---------- */
const introText = `
Aastatel 1867-1873 vahetasid tähtsad eesti kultuuritegelased Friedrich Reinhold Kreutzwald ja Lydia Koidula omavahel kirju, millest sai üks eesti kirjandusloo huvitaimateks alusdokumentideks. Need korrespondendide kirjandusteosed on siiani olulised osad rahvuslikust kirjandusest ning nende vaimukust ja sõnaosavust on leida ka siin. 

Nad kõnelesid peamiselt kirjandusest, kultuurist ja isiklikust elust. Iga kord kui teine vastas millelegi, mida esimene oli eelmises kirjas sõnanud, oli neil vahel lihtsam kuid vahel mõtlemapanev vastus. 

Sulle antakse ette jupp Koidula kirjast ja seejärel kolm võimalust, mida Kreutzwald võis siis oma kirjas vastata. Üks neist on õige, kuid vahel pole see nii lihtne...
`;

document.getElementById("introText").innerText = introText;

document.getElementById("startBtn").onclick = () => {
  document.getElementById("intro").style.display = "none";
  renderNode(current);
};

/* ---------- DATA ---------- */

const dialogue = {

q1:{text:`Oh, austatud härra! Kas "kirjaneitsi" peab jääma vanemate katuse alla?`,
responses:["q1a","q1b","q1c"]},

q1a:{text:`Kui sa ise arvad, et inimene peab tarku nõuandeid kuulda võtma...`,correct:false,next:"q2"},
q1b:{text:`Haiglane on iga tütarlapse mõte, kes ei taha abielluda...`,correct:false,next:"q2"},
q1c:{text:`Kui laul on loodud südamest, ei tohi seda vaikima sundida.`,correct:true,next:"q2"},

q2:{text:`Kas minu kirjutised on vähe väärt?`,
responses:["q2a","q2b","q2c"]},

q2a:{text:`Kui töö ei kanna vilja, tuleb see kõrvale jätta.`,correct:false,next:"q3"},
q2b:{text:`Kõik kirjutised on ilusad omal moel.`,correct:false,next:"q3"},
q2c:{text:`Parim sünnib kahtluse kaudu.`,correct:true,next:"q3"},

q3:{text:`Kas naisel on õigus kirjutada?`,
responses:["q3a","q3b","q3c"]},

q3a:{text:`Naise koht on vaikuses.`,correct:false,next:"q4"},
q3b:{text:`Kõik võivad teha mida tahavad.`,correct:false,next:"q4"},
q3c:{text:`Ka naise sõnal on jõud.`,correct:true,next:"q4"},

q4:{text:`Ma kardan oma teed.`,
responses:["q4a","q4b","q4c"]},

q4a:{text:`Siis ära mine edasi.`,correct:false,next:"q5"},
q4b:{text:`Kõik läheb hästi.`,correct:false,next:"q5"},
q4c:{text:`Tee selgineb liikudes.`,correct:true,next:"q5"},

q5:{text:`Kas kiri peab vastuseid andma?`,
responses:["q5a","q5b","q5c"]},

q5a:{text:`Jah, alati.`,correct:false,next:null},
q5b:{text:`Küsimused pole olulised.`,correct:false,next:null},
q5c:{text:`Hea kiri avab arutelu.`,correct:true,next:null},

};

/* ---------- RENDER ---------- */

function renderNode(id) {
  const node = dialogue[id];

  center.innerText = node.text;
  container.innerHTML = "";
  info.innerText = "";

  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const radius = 250;

  node.responses.forEach((rid, i) => {
    const angle = (i / node.responses.length) * Math.PI * 2;

    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;

    const div = document.createElement("div");
    div.className = "option";
    div.innerText = dialogue[rid].text;

    div.style.left = x + "px";
    div.style.top = y + "px";

    div.onclick = () => selectOption(rid);

    container.appendChild(div);
  });

  setTimeout(drawLines, 30);
}

/* ---------- SELECT ---------- */

function selectOption(id) {

  if (gameOver) return;

  const node = dialogue[id];
  const options = document.querySelectorAll(".option");

  options.forEach(o => o.style.pointerEvents = "none");

  let clicked = null;

  options.forEach(opt => {
    if (opt.innerText === node.text) {
      clicked = opt;
    }
  });

  if (node.correct) {
    score += 10;
    info.innerText = "Hea tõlgendus!";
    correctSound.currentTime = 0;
    correctSound.play();
    clicked.classList.add("correct");
  } else {
    score -= 5;
    info.innerText = "Ei sobi.";
    wrongSound.currentTime = 0;
    wrongSound.play();
    clicked.classList.add("wrong");

    options.forEach(opt => {
      const text = opt.innerText;

      const match = Object.values(dialogue)
        .find(d => d.text === text);

      if (match && match.correct) {
        opt.classList.add("correct");
      }
    });
  }

  updateScore();

  if (node.next) {
    current = node.next;

    setTimeout(() => renderNode(current), 800);

  } else {
    setTimeout(endGame, 800);
  }
}

/* ---------- END ---------- */

function endGame() {
  gameOver = true;

  document.querySelectorAll(".option").forEach(el => {
    el.style.pointerEvents = "none";
    el.style.opacity = "0.6";
  });

  finalText.innerText = "Mäng läbi! Sinu tulemus: " + score;
  endScreen.style.display = "flex";
}

/* ---------- RESTART ---------- */

document.getElementById("restartBtn").onclick = () => {
  location.reload();
};

/* ---------- SCORE ---------- */

function updateScore() {
  scoreEl.innerText = "Score: " + score;
}

/* ---------- LINES ---------- */

function drawLines() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  const c = center.getBoundingClientRect();
  const cx = c.left + c.width/2;
  const cy = c.top + c.height/2;

  document.querySelectorAll(".option").forEach(opt => {
    const r = opt.getBoundingClientRect();

    ctx.beginPath();
    ctx.moveTo(cx,cy);
    ctx.lineTo(r.left+r.width/2, r.top+r.height/2);
    ctx.strokeStyle="#777";
    ctx.stroke();
  });
}