
/* Visual polish JS patch */

function ensureParticles(){
  if (document.querySelector(".floating-particles")) return;

  const wrap = document.createElement("div");
  wrap.className = "floating-particles";

  const colors = ["#62e7ff", "#ff6acb", "#f4c86a", "#2fe08c"];
  for(let i=0;i<18;i++){
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = `${Math.random()*100}%`;
    p.style.bottom = `${-10 - Math.random()*40}px`;
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = `${10 + Math.random()*14}s`;
    p.style.animationDelay = `${Math.random()*8}s`;
    p.style.opacity = `${0.08 + Math.random()*0.12}`;
    const size = 5 + Math.random()*8;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    wrap.appendChild(p);
  }
  document.body.appendChild(wrap);
}

function addSpinButtonFeedback(){
  const spinBtn = Array.from(document.querySelectorAll("button")).find(
    b => (b.textContent || "").trim().toUpperCase() === "SPIN"
  );
  if (!spinBtn) return;

  if (spinBtn.dataset.polishBound === "1") return;
  spinBtn.dataset.polishBound = "1";

  spinBtn.addEventListener("click", ()=>{
    spinBtn.classList.remove("spin-press");
    void spinBtn.offsetWidth;
    spinBtn.classList.add("spin-press");
  });
}

function setReelSpinningState(isSpinning){
  const strips = document.querySelectorAll(".reel-strip");
  strips.forEach(s => s.classList.toggle("spinning", !!isSpinning));
}

function flashWinningCells(winning){
  if (!Array.isArray(winning) || !winning.length) return;

  const set = new Set(winning.map(([y,x]) => `${y}:${x}`));
  const strips = Array.from({length: 6}, (_, i) => document.getElementById(`reel${i}`));

  for(let x=0;x<6;x++){
    const strip = strips[x];
    if (!strip) continue;
    const cells = strip.querySelectorAll(".symbol");
    cells.forEach((cell, y)=>{
      cell.classList.toggle("win-line-flash", set.has(`${y}:${x}`));
    });
  }

  setTimeout(()=>{
    document.querySelectorAll(".win-line-flash").forEach(el=>el.classList.remove("win-line-flash"));
  }, 900);
}

(function initVisualPolish(){
  ensureParticles();
  addSpinButtonFeedback();
})();
