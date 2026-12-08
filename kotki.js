// Kotki – małe, rysowane czarne kotki jako urozmaicenie quizu (rzutnik i telefon).
// Wyłączenie: w config.js ustaw  kotki: false
(function () {
  const ON = !window.QUIZ || window.QUIZ.kotki !== false;
  const SVG = {"walk": "<svg viewBox=\"0 0 140 92\"><g class=\"bob\"> <path class=\"tail\" d=\"M33 58 C18 54 12 40 20 28 C23 24 28 26 26 31\" fill=\"none\" stroke=\"#2b2722\" stroke-width=\"7\" stroke-linecap=\"round\"/> <g class=\"legsA\"><path d=\"M90 66 L95 84 M81 68 L76 84 M45 66 L39 84 M55 68 L60 84\" stroke=\"#2b2722\" stroke-width=\"7\" stroke-linecap=\"round\"/></g> <g class=\"legsB\"><path d=\"M90 66 L86 84 M81 68 L85 84 M45 66 L49 84 M55 68 L51 84\" stroke=\"#2b2722\" stroke-width=\"7\" stroke-linecap=\"round\"/></g> <path d=\"M30 58 C28 44 48 38 70 40 C90 41 102 46 102 58 C102 70 90 73 68 73 C46 73 32 73 30 58 Z\" fill=\"#2b2722\"/> <path d=\"M98 38 L100 16 L111 29 Z M111 29 L123 15 L125 38 Z\" fill=\"#2b2722\"/> <path d=\"M93 46 C91 32 103 26 114 27 C125 29 129 41 125 51 C121 60 105 62 98 57 C95 54 93 50 93 46 Z\" fill=\"#2b2722\"/> <ellipse cx=\"114\" cy=\"42\" rx=\"5\" ry=\"6\" fill=\"#ffd24a\"/><ellipse cx=\"115\" cy=\"42.5\" rx=\"1.6\" ry=\"4.6\" fill=\"#2b2722\"/> <path d=\"M124 47 h4 l-2 2.6 z\" fill=\"#ff9a8a\"/> <path d=\"M120 51 L134 48 M120 53 L134 56\" stroke=\"#d9d2c5\" stroke-width=\"1.3\" stroke-linecap=\"round\"/> </g></svg>", "peek": "<svg viewBox=\"0 0 120 92\"> <path d=\"M28 50 L26 12 L54 36 Z M66 36 L94 12 L92 50 Z\" fill=\"#2b2722\"/> <path d=\"M33 40 L32 24 L45 35 Z M75 35 L88 24 L87 40 Z\" fill=\"#ff9a8a\" opacity=\".35\"/> <path d=\"M20 94 C16 60 27 34 60 33 C93 34 104 60 100 94 Z\" fill=\"#2b2722\"/> <ellipse cx=\"45\" cy=\"58\" rx=\"9\" ry=\"11\" fill=\"#ffd24a\"/><ellipse cx=\"75\" cy=\"58\" rx=\"9\" ry=\"11\" fill=\"#ffd24a\"/> <g class=\"pupils\"><ellipse cx=\"45\" cy=\"59\" rx=\"3\" ry=\"8\" fill=\"#2b2722\"/><ellipse cx=\"75\" cy=\"59\" rx=\"3\" ry=\"8\" fill=\"#2b2722\"/> <circle cx=\"47\" cy=\"54\" r=\"1.6\" fill=\"#fff\"/><circle cx=\"77\" cy=\"54\" r=\"1.6\" fill=\"#fff\"/></g> <g class=\"lids\"><rect x=\"34\" y=\"45\" width=\"22\" height=\"26\" rx=\"10\" fill=\"#2b2722\"/><rect x=\"64\" y=\"45\" width=\"22\" height=\"26\" rx=\"10\" fill=\"#2b2722\"/> <path d=\"M37 59 q8 4 16 0 M67 59 q8 4 16 0\" stroke=\"#d9d2c5\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g> <path d=\"M56 73 h8 l-4 4.5 z\" fill=\"#ff9a8a\"/> <path d=\"M34 72 L14 69 M34 77 L15 80 M86 72 L106 69 M86 77 L105 80\" stroke=\"#d9d2c5\" stroke-width=\"1.4\" stroke-linecap=\"round\"/> <path d=\"M8 94 C8 80 30 79 33 94 Z M87 94 C90 79 112 80 112 94 Z\" fill=\"#2b2722\" stroke=\"#4a443d\" stroke-width=\"1.5\"/> <path d=\"M16 94 v-5 M24 94 v-5 M96 94 v-5 M104 94 v-5\" stroke=\"#6b645b\" stroke-width=\"1.4\" stroke-linecap=\"round\"/> </svg>", "sit": "<svg viewBox=\"0 10 100 114\"> <path class=\"tail\" d=\"M70 118 C86 118 92 104 86 92 C84 88 80 89 81 93\" fill=\"none\" stroke=\"#2b2722\" stroke-width=\"7\" stroke-linecap=\"round\"/> <path d=\"M24 121 C16 98 24 70 50 64 C76 70 84 98 76 121 Z\" fill=\"#2b2722\"/> <path d=\"M34 121 c0 -6 12 -6 12 0 M54 121 c0 -6 12 -6 12 0\" fill=\"none\" stroke=\"#5a534a\" stroke-width=\"1.6\" stroke-linecap=\"round\"/> <g class=\"head\"> <path d=\"M28 46 L26 14 L48 30 Z M52 30 L74 14 L72 46 Z\" fill=\"#2b2722\"/> <path d=\"M24 48 C24 31 38 25 50 25 C63 25 76 31 76 48 C76 63 64 71 50 71 C36 71 24 63 24 48 Z\" fill=\"#2b2722\"/> <path d=\"M34 48 q5 -7 10 0 M56 48 q5 -7 10 0\" stroke=\"#ffd24a\" stroke-width=\"3.4\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M46.5 54 h7 l-3.5 4 z\" fill=\"#ff9a8a\"/> <path d=\"M45 61 q2.5 3 5 0 q2.5 3 5 0\" stroke=\"#d9d2c5\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M32 56 L16 54 M32 60 L17 63 M68 56 L84 54 M68 60 L83 63\" stroke=\"#d9d2c5\" stroke-width=\"1.3\" stroke-linecap=\"round\"/> </g> </svg>", "crown": "<svg viewBox=\"0 2 100 122\" style=\"margin-bottom:-20px\"> <path class=\"tail\" d=\"M70 118 C86 118 92 104 86 92 C84 88 80 89 81 93\" fill=\"none\" stroke=\"#2b2722\" stroke-width=\"7\" stroke-linecap=\"round\"/> <path d=\"M24 121 C16 98 24 70 50 64 C76 70 84 98 76 121 Z\" fill=\"#2b2722\"/> <path d=\"M34 121 c0 -6 12 -6 12 0 M54 121 c0 -6 12 -6 12 0\" fill=\"none\" stroke=\"#5a534a\" stroke-width=\"1.6\" stroke-linecap=\"round\"/> <path d=\"M28 46 L26 14 L48 30 Z M52 30 L74 14 L72 46 Z\" fill=\"#2b2722\"/> <path d=\"M24 48 C24 31 38 25 50 25 C63 25 76 31 76 48 C76 63 64 71 50 71 C36 71 24 63 24 48 Z\" fill=\"#2b2722\"/> <g class=\"crown\"><path d=\"M35 27 L33 9 L42 17 L50 4 L58 17 L67 9 L65 27 Z\" fill=\"#ffc94a\" stroke=\"#2b2722\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/> <circle cx=\"50\" cy=\"20\" r=\"2.4\" fill=\"var(--coral)\"/></g> <path d=\"M34 48 q5 -7 10 0 M56 48 q5 -7 10 0\" stroke=\"#ffd24a\" stroke-width=\"3.4\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M46.5 54 h7 l-3.5 4 z\" fill=\"#ff9a8a\"/> <path d=\"M45 61 q2.5 3 5 0 q2.5 3 5 0\" stroke=\"#d9d2c5\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M32 56 L16 54 M32 60 L17 63 M68 56 L84 54 M68 60 L83 63\" stroke=\"#d9d2c5\" stroke-width=\"1.3\" stroke-linecap=\"round\"/> </svg>", "sleep": "<svg viewBox=\"0 0 160 100\"> <g class=\"body\"> <path d=\"M22 82 C14 52 50 32 92 35 C130 38 148 60 141 81 C130 94 34 94 22 82 Z\" fill=\"#2b2722\"/> <path d=\"M140 76 C146 96 104 100 60 93\" fill=\"none\" stroke=\"#2b2722\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M134 88 C120 95 96 96 70 91\" fill=\"none\" stroke=\"#4a443d\" stroke-width=\"1.4\" stroke-linecap=\"round\"/> </g> <path d=\"M22 62 L17 42 L35 53 Z M41 53 L49 37 L56 57 Z\" fill=\"#2b2722\"/> <path d=\"M15 78 C11 61 27 49 45 52 C61 56 66 71 58 82 C48 92 23 92 15 78 Z\" fill=\"#2b2722\"/> <path d=\"M25 70 q4.5 4 9 0 M42 70 q4.5 4 9 0\" stroke=\"#d9d2c5\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M35 75 h5 l-2.5 3 z\" fill=\"#ff9a8a\"/><path d=\"M27 78 L12 77 M27 81 L13 84 M50 78 L64 76 M50 81 L63 83\" stroke=\"#d9d2c5\" stroke-width=\"1.1\" stroke-linecap=\"round\"/> </svg>", "pat": "<svg viewBox=\"0 0 140 130\"> <path class=\"tail\" d=\"M28 122 C8 120 4 100 14 90\" fill=\"none\" stroke=\"#2b2722\" stroke-width=\"7\" stroke-linecap=\"round\"/> <path d=\"M22 125 C14 104 22 80 55 76 C88 80 96 104 88 125 Z\" fill=\"#2b2722\"/> <path d=\"M34 125 c0 -7 13 -7 13 0 M58 125 c0 -7 13 -7 13 0\" fill=\"none\" stroke=\"#5a534a\" stroke-width=\"1.6\" stroke-linecap=\"round\"/> <g class=\"arm\"><path d=\"M72 96 C88 92 102 88 114 84\" stroke=\"#2b2722\" stroke-width=\"10\" fill=\"none\" stroke-linecap=\"round\"/> <ellipse cx=\"117\" cy=\"83\" rx=\"8\" ry=\"7\" fill=\"#2b2722\"/><circle cx=\"118\" cy=\"85\" r=\"2.6\" fill=\"#ff9a8a\" opacity=\".85\"/><circle cx=\"122\" cy=\"79\" r=\"1.5\" fill=\"#ff9a8a\" opacity=\".85\"/><circle cx=\"117\" cy=\"78\" r=\"1.5\" fill=\"#ff9a8a\" opacity=\".85\"/></g> <path d=\"M28 44 L25 12 L48 30 Z M62 30 L85 12 L82 44 Z\" fill=\"#2b2722\"/> <path d=\"M22 50 C22 31 39 25 55 25 C71 25 88 31 88 50 C88 68 73 78 55 78 C37 78 22 68 22 50 Z\" fill=\"#2b2722\"/> <path d=\"M36 52 q6 -7 12 0 M62 52 q6 -7 12 0\" stroke=\"#ffd24a\" stroke-width=\"3.4\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M51.5 58 h7 l-3.5 4 z\" fill=\"#ff9a8a\"/> <path d=\"M49 66 q3 3 6 0 q3 3 6 0\" stroke=\"#d9d2c5\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/>  <path d=\"M30 60 L12 58 M30 64 L13 67 M80 60 L98 58 M80 64 L97 67\" stroke=\"#d9d2c5\" stroke-width=\"1.3\" stroke-linecap=\"round\"/> </svg>"};
  function mk(cls, svg, extra) {
    const d = document.createElement("div");
    d.className = "kot " + cls; d.setAttribute("aria-hidden", "true");
    d.innerHTML = (extra || "") + SVG[svg];
    return d;
  }
  const K = { on: ON };

  // RZUTNIK, poczekalnia: kotek co ~50 s przechodzi przy dolnej krawędzi i w połowie przystaje.
  // Jedna oś czasu (JS) steruje i przesuwaniem, i łapkami – łapki ruszają się tylko wtedy, gdy kotek idzie.
  const CYCLE = 50, T1 = 11, T2 = 14.5, T3 = 24, DELAY = 3;   // sekundy: idzie do połowy, stoi, idzie dalej, przerwa
  K.lobby = function (stage) {
    if (!ON || !stage) return;
    const lane = document.createElement("div"); lane.className = "kot-lane";
    const w = mk("kot-walk", "walk"); lane.appendChild(w); stage.appendChild(lane);
    const legA = w.querySelector(".legsA"), legB = w.querySelector(".legsB"), bob = w.querySelector(".bob");
    const t0 = performance.now() / 1000 + DELAY;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    (function frame() {
      if (!lane.isConnected) return;
      const W = lane.clientWidth, vh = window.innerHeight / 100, cw = w.offsetWidth;
      const from = -cw - 2 * vh, mid = W * .45, to = W + 2 * vh;
      const t = performance.now() / 1000 - t0;
      const c = t < 0 ? -1 : t % CYCLE;
      let x, moving = false;
      if (c < 0 || c >= T3) x = from;
      else if (c < T1) { x = from + (mid - from) * (c / T1); moving = true; }
      else if (c < T2) x = mid;
      else { x = mid + (to - mid) * ((c - T2) / (T3 - T2)); moving = true; }
      const step = moving ? Math.floor(c / .25) % 2 : 0;
      w.style.transform = "translateX(" + x.toFixed(1) + "px)";
      legA.style.opacity = step ? 0 : 1; legB.style.opacity = step ? 1 : 0;
      bob.style.transform = moving && step ? "translateY(-1.5px)" : "";
      w.dataset.moving = moving ? 1 : 0; w.dataset.step = step;
      requestAnimationFrame(frame);
    })();
  };

  // RZUTNIK, pytanie: raz na pytanie, gdy odpowiedziała co najmniej połowa – za każdym razem z innego miejsca
  // [krawędź, położenie wzdłuż krawędzi w procentach]; może na chwilę przykryć tekst, po ~8 s znika
  const SPOTS = [["right", 45], ["top", 72], ["left", 58], ["bottom", 38], ["top", 22], ["right", 18], ["bottom", 80], ["left", 26], ["top", 50], ["right", 70]];
  const ROT = { bottom: 0, top: 180, right: -90, left: 90 };
  let peeked = null, peekN = 0;
  K.peek = function (stage, qid) {
    if (!ON || !stage || peeked === qid) return;
    peeked = qid;
    const [edge, pos] = SPOTS[peekN++ % SPOTS.length];
    const box = document.createElement("div"); box.className = "kot-peekbox " + edge;
    box.style[edge === "left" || edge === "right" ? "top" : "left"] = "calc(" + pos + "% - " + (edge === "left" || edge === "right" ? 6.5 : 6.5) + "vh)";
    const rot = document.createElement("div"); rot.className = "rot";
    rot.style.transform = "rotate(" + ROT[edge] + "deg)";
    rot.appendChild(mk("kot-peek", "peek")); box.appendChild(rot); stage.appendChild(box);
    box.dataset.edge = edge;
    setTimeout(() => box.remove(), 12500);
  };
  K.resetPeek = function () { peeked = null; };

  // RZUTNIK, wyniki: kotek siada przy liczbie głosów dobrej odpowiedzi (między paskiem a liczbą)
  K.sit = function (row) {
    if (!ON || !row) return;
    const track = row.querySelector(".track"), num = row.querySelector(".num");
    if (!track || !num) return;
    let c = row.querySelector(".kot-sit");
    if (!c) { c = mk("kot-sit", "sit"); row.appendChild(c); row.classList.add("kotrow"); }
    const place = () => {
      if (!c.isConnected) return window.removeEventListener("resize", place);
      const rr = row.getBoundingClientRect(), tr = track.getBoundingClientRect(), nr = num.getBoundingClientRect();
      let tw = 0;
      if (num.firstChild) { const rg = document.createRange(); rg.selectNodeContents(num); tw = rg.getBoundingClientRect().width; }
      const w = c.offsetWidth, h = w * 1.14;
      const right = nr.right - tw - w * .12;          // prawa krawędź kotka tuż przed liczbą
      const left = right - w;
      c.style.left = (left - rr.left) + "px";
      c.style.top = (rr.height - h) + "px";
      c.classList.toggle("show", tw > 0 && left >= tr.right + 2);
    };
    clearTimeout(c._t); c._t = setTimeout(place, 700);
    if (!c._r) { c._r = true; window.addEventListener("resize", place); }
  };

  // RZUTNIK, podium: kotek w koronie siada w rogu stopnia nr 1
  K.crown = function (block) {
    if (!ON || !block || block.querySelector(".kot-crown")) return;
    block.appendChild(mk("kot-crown", "crown"));
  };

  // TELEFON: śpiący kotek pod „Zapisane”, gdy gracz czeka na resztę sali
  K.sleep = function (after, on) {
    if (!after || !after.parentNode) return;
    let c = after.nextElementSibling && after.nextElementSibling.classList.contains("kot-sleep") ? after.nextElementSibling : null;
    if (!ON || !on) { if (c) c.remove(); return; }
    if (c) return;
    c = mk("kot-sleep", "sleep", '<span class="zzz">z</span><span class="zzz">z</span><span class="zzz">z</span>');
    after.parentNode.insertBefore(c, after.nextSibling);
  };

  // TELEFON, zła odpowiedź: kotek obok „Tym razem nie” klepie łapką, wylatuje serduszko
  K.pat = function (verdict) {
    if (!ON || !verdict) return;
    verdict.classList.add("kotv");
    verdict.appendChild(mk("kot-pat", "pat", '<span class="heart">♥</span>'));
  };

  window.Kotki = K;
})();
