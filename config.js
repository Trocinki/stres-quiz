// ============================================================
//  1. KONFIGURACJA FIREBASE (projekt stres-quiz)
//  Żeby przetestować stronę bez Firebase, wpisz w apiKey
//  "WKLEJ_TUTAJ" – wtedy działa tryb DEMO w jednej przeglądarce.
// ============================================================
window.QUIZ_FIREBASE = {
  apiKey: "AIzaSyABB81VzLWsrdX7H2kusV-A4yKjjBnJpcE",
  authDomain: "stres-quiz.firebaseapp.com",
  databaseURL: "https://stres-quiz-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "stres-quiz",
  storageBucket: "stres-quiz.firebasestorage.app",
  messagingSenderId: "89402578183",
  appId: "1:89402578183:web:736b2e0b3a20e9ae3621a2"
};

// ============================================================
//  2. PYTANIA
//  type: "poll"  = głosowanie bez dobrej odpowiedzi
//  type: "quiz"  = pytanie z dobrą odpowiedzią (correct = numer od 0)
//  tags          = podpisy pokazywane przy odpowiedziach po odsłonięciu
//  piece         = numer elementu schematu (od 0), który odsłania to pytanie
//  compareWith   = id głosowania, z którym porównać wyniki
// ============================================================
window.QUIZ = {
  title: "Stres według Lazarusa i Folkman",
  version: "v1.4 · 9.12, 8:40",   // numer wersji widoczny na stronie – podbijany przy każdej zmianie
  kotki: true,   // rysowane czarne kotki (poczekalnia, pytanie, wyniki, podium, telefon); false = wyłączone
  questions: [
    {
      id: "q0", type: "poll",
      context: "Prowadząca ogłasza, że za tydzień jest kolokwium z całego semestru.",
      text: "Jak to odbierasz?",
      options: ["Jest mi to obojętne", "Cieszę się z tego", "Wyzwanie, dam radę", "Zagrożenie, boję się"],
      tags: ["nieistotna", "pozytywna", "wyzwanie", "zagrożenie"],
      note: "Informacja jest dla wszystkich ta sama, a to, jak ją odbieramy, zależy od tego, kto ją ocenia. Stres to relacja osoby z sytuacją, czyli transakcja."
    },
    // suwaki: ocena pierwotna (oś pozioma) i wtórna (oś pionowa); odpowiedź zapisana jako x*11+y (0..120)
    {
      id: "q0s", type: "scale",
      context: "Wciąż to samo kolokwium z całego semestru za tydzień.",
      text: "Oceń to kolokwium na dwóch suwakach.",
      label: "Ankieta · dwa suwaki · tu nie ma dobrej odpowiedzi",
      x: { label: "Ile możesz na tym kolokwium stracić lub zyskać?", short: "ocena pierwotna", axis: "Ile mogę stracić lub zyskać?", min: "nic", max: "bardzo dużo" },
      y: { label: "Na ile czujesz, że dasz sobie z nim radę?", short: "ocena wtórna", axis: "Na ile dam sobie radę?", min: "wcale", max: "w pełni" },
      zones: { left: "bez znaczenia", low: "w stronę zagrożenia", high: "w stronę wyzwania" },
      note: "Każda kropka to jedna osoba (kropka z liczbą to kilka osób). Sytuacja ta sama, a kropki są rozrzucone po całym wykresie: każdy inaczej ocenił, ile może stracić lub zyskać (ocena pierwotna) i na ile da sobie radę (ocena wtórna). Napisy pokazują tylko kierunki, a nie sztywne granice. Zagrożenie i wyzwanie mogą nawet występować razem."
    },
    {
      id: "q1", type: "poll",
      context: "Wciąż to samo kolokwium za tydzień.",
      text: "Co robisz najpierw?",
      options: ["Robię plan nauki", "Proszę kogoś o notatki", "Wyżalam się znajomym", "Staram się o tym nie myśleć"],
      tags: ["problem", "problem", "emocje", "emocje (unikanie)"],
      note: "Plan i notatki zmieniają samą sytuację, więc to radzenie sobie skoncentrowane na problemie. Wyżalanie się i odsuwanie myśli zmieniają to, jak się czujemy, więc to radzenie sobie skoncentrowane na emocjach."
    },
    {
      id: "q2", type: "poll",
      context: "Nowa informacja: kolokwium może tylko podnieść ocenę końcową, nie może jej obniżyć.",
      text: "Jak to odbierasz teraz?",
      options: ["Jest mi to obojętne", "Cieszę się z tego", "Wyzwanie, dam radę", "Zagrożenie, boję się"],
      tags: ["nieistotna", "pozytywna", "wyzwanie", "zagrożenie"],
      compareWith: "q0",
      note: "Kolokwium jest to samo, ale doszła nowa informacja, więc każdy ocenił sytuację jeszcze raz. To ponowna ocena, nawet jeśli komuś wyszło tak samo."
    },
    // ---------- Maciej: wstęp ----------
    {
      id: "q3", type: "quiz",
      text: "Podczas biegania tętno mocno rośnie, a człowiek wcale nie musi być zestresowany. Co według Lazarusa i Folkman z tego wynika?",
      options: ["Wysiłek fizyczny zawsze jest stresorem", "Tętno to najlepsza miara poziomu stresu", "Stres to głównie praca układu współczulnego", "Sama reakcja ciała nie świadczy o stresie"],
      correct: 3,
      note: "To jeden z zarzutów wobec starszych ujęć: z samej reakcji organizmu nie da się stwierdzić, czy ktoś jest zestresowany."
    },
    {
      id: "q4", type: "quiz", piece: 0,
      text: "Lazarus i Folkman porównują transakcję osoby i otoczenia do serca, które składa się z komórek. Co ma pokazać to porównanie?",
      options: ["Całość działa inaczej niż jej części osobno", "Stres zaczyna się zawsze od reakcji serca", "Osobę i otoczenie da się opisać oddzielnie", "Stres wpływa przede wszystkim na krążenie"],
      correct: 0,
      note: "W transakcji osoba i otoczenie łączą się w nową całość. Opisanie ich oddzielnie to interakcja, nie transakcja."
    },
    // ---------- Lucyna: ocena pierwotna i wtórna ----------
    {
      id: "q6", type: "quiz", piece: 1,
      text: "Przed jutrzejszym wystąpieniem Ola czuje lęk i myśli, że się skompromituje. Jaki to rodzaj oceny pierwotnej?",
      options: ["Wyzwanie", "Krzywda / strata", "Zagrożenie", "Nieistotna"],
      correct: 2,
      note: "Szkoda jeszcze się nie wydarzyła, a emocje są negatywne, więc to zagrożenie. Przy wyzwaniu byłaby ekscytacja i nadzieja."
    },
    {
      id: "q7", type: "quiz", piece: 2,
      text: "Na jakie pytanie odpowiada ocena wtórna?",
      options: ["Czy mam tu coś do stracenia lub zyskania?", "Co mogę i co należy z tym zrobić?", "Czy to, co zrobiłem, coś zmieniło?", "Czy ta sytuacja jest dla mnie ważna?"],
      correct: 1,
      note: "Ocena wtórna sprawdza możliwości: jakie mam opcje, czy zadziałają i czy mam na nie zasoby."
    },
    // ---------- Julia: coping ----------
    {
      id: "q9", type: "quiz", piece: 3,
      text: "Przed kolokwium Tomek robi listę zagadnień i szuka brakujących notatek. Jakie to radzenie sobie?",
      options: ["Skoncentrowane na problemie", "Skoncentrowane na emocjach", "Skoncentrowane na unikaniu", "Skoncentrowane na znaczeniu"],
      correct: 0,
      note: "Tomek próbuje zmienić samą sytuację: określa problem i szuka informacji."
    },
    {
      id: "q10b", type: "quiz",
      label: "Przyporządkuj strategię · 1 punkt",
      text: "Michał bardzo się stresuje przed wystąpieniami, więc zapisuje się na warsztaty z mówienia publicznego. Jakie to radzenie sobie?",
      options: ["Skoncentrowane na problemie", "Skoncentrowane na emocjach"],
      correct: 0,
      note: "Wygląda na pracę nad sobą, ale Michał uczy się nowej umiejętności, a to zmienia samą sytuację na wystąpieniu. Według Lazarusa i Folkman radzenie sobie skoncentrowane na problemie może dotyczyć otoczenia albo samego siebie, np. nauki nowych umiejętności."
    },
    {
      id: "q11", type: "quiz",
      text: "Który sposób radzenia sobie jest według Lazarusa i Folkman najskuteczniejszy?",
      options: ["Zawsze ten skoncentrowany na problemie", "Zawsze ten skoncentrowany na emocjach", "Ten, który najszybciej przynosi ulgę", "To zależy od sytuacji i zasobów człowieka"],
      correct: 3,
      note: "Nie ma jednego uniwersalnego sposobu. Liczą się okoliczności, zasoby i skutki krótko- i długoterminowe."
    },
    // ---------- Iga: ponowna ocena i krytyka ----------
    {
      id: "q12", type: "quiz", piece: 4,
      text: "Studentka nie zdała egzaminu. Najpierw myśli: „nie nadaję się na studia”. Kilka dni później: „jeden niezdany egzamin nie znaczy, że się nie nadaję”. Co zaszło przy tej drugiej myśli?",
      options: ["Ocena pierwotna", "Ponowna ocena", "Ocena wtórna", "Unikanie"],
      correct: 1,
      note: "Po czasie spojrzała na sytuację jeszcze raz, spokojniej, i zmieniła jej znaczenie. To ponowna ocena. Ocena wtórna byłaby np. „mogę poprawić egzamin”."
    },
    {
      id: "q13", type: "quiz",
      text: "Jaki zarzut stawia się modelowi Lazarusa i Folkman?",
      options: ["Za bardzo skupia się na fizjologii stresu", "Nie bierze pod uwagę tego, jak oceniamy sytuację", "Pomija, że emocje mogą być powodem radzenia sobie", "Traktuje stres jak jednorazowe zdarzenie"],
      correct: 2,
      note: "W modelu emocje są skutkiem radzenia sobie, a mogą też być powodem, dla którego w ogóle zaczynamy sobie radzić."
    },
    // ---------- Jakub: rozszerzenia ----------
    {
      id: "q14", type: "quiz",
      text: "Kiedy unikanie myśli o problemie może być dobrym wyborem?",
      options: ["Gdy czekamy na wynik operacji bliskiej osoby", "Gdy zbliża się termin oddania pracy", "Gdy mamy zaległości tuż przed sesją", "Gdy w pracy narasta konflikt z szefem"],
      correct: 0,
      note: "Gdy na nic nie mamy wpływu, unikanie daje ulgę i niczego nie psuje. Gdy problem da się rozwiązać, unikanie tylko opóźnia działanie, np. prowadzi do prokrastynacji."
    }
  ],

  // ============================================================
  //  3. WSPÓLNY CEL SALI
  //  Element schematu odsłania pytanie, które ma pole "piece" z jego
  //  numerem (od 0). Pozostałe pytania quizowe dają tylko punkty.
  //  (Bez pól "piece": 1. pytanie quizowe -> 1. element itd.)
  //  Element się odsłania, jeśli co najmniej "threshold" osób, które
  //  odpowiedziały, odpowie dobrze (0.6 = 60%).
  // ============================================================
  goal: {
    threshold: 0.6,
    pieces: [
      { title: "Osoba i sytuacja", sub: "spotkanie, czyli transakcja" },
      { title: "Ocena pierwotna", sub: "czy to dla mnie ważne?" },
      { title: "Ocena wtórna", sub: "co mogę z tym zrobić?" },
      { title: "Radzenie sobie", sub: "problem i emocje" },
      { title: "Ponowna ocena", sub: "i wszystko od nowa" }
    ]
  },

  // ============================================================
  //  4. PODIUM
  //  Punkt za każdą dobrą odpowiedź w pytaniach "quiz" (ankiety bez punktów).
  //  tiebreak: "time" = przy remisie wyżej jest ten, kto szybciej odpowiadał
  //            "none" = remis zostaje remisem (kilka osób na jednym miejscu)
  // ============================================================
  //  revealAt: po ilu ms od wejścia na podium pokazuje się [1., 2., 3.] miejsce (najpierw 3., na końcu 1.)
  podium: { size: 3, tiebreak: "time", revealAt: [6400, 3600, 900] },

  // ============================================================
  //  5. PROFIL GRACZA (nick, kolor, krój pisma)
  //  Nick wpisuje się w poczekalni; domyślnie jest losowy pseudonim.
  //  maxLen = maksymalna długość nicka (musi się zgadzać z regułami bazy: 18)
  // ============================================================
  profile: {
    maxLen: 18,
    // kolory: [nazwa, kolor]. Numer koloru = pozycja na tej liście (tak jest zapisany w bazie).
    // Kolor tekstu (biały/ciemny) dobiera się sam pod kontrast. Max 16 (tyle przepuszczają reguły bazy).
    colors: [
      ["Malina", "#b3164e"], ["Szałwia", "#a3b69f"], ["Lawenda", "#bcaee0"], ["Morski", "#1f7a80"],
      ["Brzoskwinia", "#f6bd9c"], ["Granat", "#27375e"], ["Pudrowy róż", "#ecc5c9"], ["Brudny róż", "#a85a6d"],
      ["Bordo", "#7a2638"], ["Śliwka", "#6b3f69"], ["Błękit", "#a9c8e8"], ["Butelkowa zieleń", "#2d5a4a"],
      ["Musztarda", "#d8a73c"], ["Koral", "#c44a32"], ["Mokka", "#8a6a57"], ["Grafit", "#3b3f45"]
    ],
    // kolejność na telefonie (numery z listy wyżej), ułożona odcieniami
    colorOrder: [6, 7, 0, 8, 9, 2, 5, 10, 3, 11, 1, 12, 4, 13, 14, 15],
    // z tych kolorów losuje się kolor na start (numery 0..5 przechodzą też przez stare reguły bazy)
    startColors: [0, 1, 2, 3, 4, 5],
    fonts: ["Elegancki", "Zwykłe", "Odręczne", "Maszyna"],  // kroje: f0..f3 w style.css
    // emotka-awatar: można wpisać dowolną z klawiatury, a te są do szybkiego wyboru
    emojis: ["😀","😎","🤓","😴","🥳","🤯","😬","🙃","🤔","😇","🥲","😤","🫠","🤠","👻","🤖",
             "🦦","🦔","🦉","🦊","🦡","🐼","🐢","🦭","🦫","🐿️","🐧","🐨","🐘","🦒","🦙","🐱",
             "🦥","🐸","🐙","🦄","🐝","🌵","🌻","🍀","🔥","⚡","🌈","⭐","☕","🍕","📚","🧠",
             "🎧","🎮","⚽","🎸","🚀","💡","🎯","🧘","💪","❤️","💜","💚"]
  },

  // reakcje z telefonów lecące po rzutniku (przy wynikach i na podium)
  reactions: ["👏", "😂", "😮", "🔥", "❤️", "🤯"],

  // losowe pseudonimy: przymiotnik [męski, żeński], zwierzak [nazwa, "m" albo "f"]
  names: {
    adjectives: [
      ["Spokojny", "Spokojna"], ["Dzielny", "Dzielna"], ["Sprytny", "Sprytna"], ["Zaspany", "Zaspana"],
      ["Odważny", "Odważna"], ["Wyluzowany", "Wyluzowana"], ["Ambitny", "Ambitna"], ["Czujny", "Czujna"],
      ["Ogarnięty", "Ogarnięta"], ["Opanowany", "Opanowana"], ["Zmotywowany", "Zmotywowana"], ["Pogodny", "Pogodna"],
      ["Uważny", "Uważna"], ["Rozważny", "Rozważna"], ["Wyspany", "Wyspana"], ["Skupiony", "Skupiona"]
    ],
    animals: [
      ["Wydra", "f"], ["Jeż", "m"], ["Sowa", "f"], ["Lis", "m"], ["Borsuk", "m"], ["Kapibara", "f"],
      ["Panda", "f"], ["Żółw", "m"], ["Foka", "f"], ["Bóbr", "m"], ["Wiewiórka", "f"], ["Pingwin", "m"],
      ["Koala", "f"], ["Słoń", "m"], ["Żyrafa", "f"], ["Lama", "f"], ["Kot", "m"], ["Leniwiec", "m"],
      ["Mors", "m"], ["Alpaka", "f"]
    ]
  }
};

// ---------- pomocnicze: pseudonimy i profile (używają ich obie strony) ----------
(function () {
  const Q = window.QUIZ, A = Q.names.adjectives, Z = Q.names.animals, P = Q.profile;
  function pseudonym(n) {
    n = Math.abs(Math.floor(n)) % (A.length * Z.length);
    const animal = Z[n % Z.length], adj = A[Math.floor(n / Z.length)];
    return adj[animal[1] === "f" ? 1 : 0] + " " + animal[0];
  }
  function hash(str) { let h = 7; for (const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
  function initials(name) {
    const w = name.split(/\s+/).filter(Boolean);
    const first = s => Array.from(s)[0] || "";
    const t = w.length > 1 ? first(w[0]) + first(w[1]) : Array.from(name).slice(0, 2).join("");
    return t.toUpperCase() || "?";
  }
  // style kolorów (.av.cN, .sw.cN) generowane z listy powyżej: tekst biały albo ciemny, co da lepszy kontrast
  (function () {
    function lum(h) {
      const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    }
    const css = P.colors.map(([, hex], i) => {
      const L = lum(hex), white = 1.05 / (L + 0.05), ink = (L + 0.05) / (lum("#1d1a16") + 0.05);
      const light = ink > white;
      return ".av.c" + i + ",.sw.c" + i + ",.cdot.c" + i + "{background:" + hex + ";color:" + (light ? "var(--ink)" : "#fff") + "}" +
        (light ? ".av.c" + i + ",.cdot.c" + i + "{box-shadow:inset 0 0 0 1px rgba(29,26,22,.12)}" : "");
    }).join("\n");
    const st = document.createElement("style"); st.id = "quiz-colors"; st.textContent = css;
    document.head.appendChild(st);
  })();
  // emotka-awatar: dokładnie jeden znak graficzny będący emoji (np. 👍🏽, 👩‍💻 i 🇵🇱 też się liczą jako jeden)
  function graphemes(str) {
    try { if (typeof Intl !== "undefined" && Intl.Segmenter) return Array.from(new Intl.Segmenter("pl", { granularity: "grapheme" }).segment(str), x => x.segment); } catch (e) {}
    return Array.from(str);
  }
  let EMO = null;
  try { EMO = new RegExp("\\p{Extended_Pictographic}|\\p{Regional_Indicator}", "u"); } catch (e) {}
  function isEmoji(g) { return !!g && g.length <= 16 && (EMO ? EMO.test(g) : /[\u2600-\u27BF\uD83C-\uDBFF]/.test(g)); }
  window.QuizEmoji = function (s) {   // "" gdy to nie jest pojedyncza emotka
    s = String(s || "").trim(); if (!s) return "";
    const g = graphemes(s);
    return g.length === 1 && isEmoji(g[0]) ? g[0] : "";
  };
  window.QuizLastEmoji = function (s) {   // ostatnia emotka z wpisanego tekstu (np. gdy ktoś dopisał drugą)
    const g = graphemes(String(s || "")).filter(isEmoji);
    return g.length ? g[g.length - 1] : "";
  };
  window.QuizColorName = function (i) { const c = P.colors[i]; return c ? c[0] : ""; };
  window.QuizClean = function (txt) { return String(txt || "").replace(/\s+/g, " ").trim().slice(0, P.maxLen); };
  // losujemy tylko pseudonimy mieszczące się w limicie długości (reguły bazy odrzucają dłuższe niż maxLen)
  window.QuizRandomName = function () {
    for (let i = 0; i < 50; i++) { const s = pseudonym(Math.random() * 1e9); if (s.length <= P.maxLen) return s; }
    return window.QuizClean(pseudonym(Math.random() * 1e9));
  };
  window.QuizRandomProfile = function () {
    return { n: window.QuizRandomName(), c: P.startColors[Math.floor(Math.random() * P.startColors.length)], f: Math.floor(Math.random() * P.fonts.length) };
  };
  // v = zapis z bazy, hid = nick ukryty przez prowadzącego (wtedy pokazujemy zastępczy pseudonim)
  window.QuizProfile = function (v, pid, hid) {
    if (!v || typeof v !== "object" || typeof v.n !== "string" || !v.n.trim()) {
      const name = pseudonym(hash(pid));
      return { name, initials: initials(name), emoji: "", color: P.startColors[hash(pid) % P.startColors.length], font: 1, hidden: false };
    }
    const hidden = hid != null && hid === v.n;
    const name = hidden ? pseudonym(hash(pid)) : window.QuizClean(v.n);
    const emoji = hidden ? "" : window.QuizEmoji(v.e);
    return { name, initials: emoji || initials(name), emoji, color: Math.abs(v.c | 0) % P.colors.length, font: hidden ? 1 : Math.abs(v.f | 0) % P.fonts.length, hidden };
  };
})();
