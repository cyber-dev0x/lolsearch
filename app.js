const queryEl = document.getElementById("query");
const modeEl = document.getElementById("mode");
const goEl = document.getElementById("go");
const outputEl = document.getElementById("output");
const sessionInfoEl = document.getElementById("sessionInfo");

const state = { turns: 0 };

const personas = [
  { name: "Crypto Uncle", quirk: "calls everything a bullish signal" },
  { name: "Sleep-Deprived Student", quirk: "hasn't slept in 48 hours" },
  { name: "Comment Philosopher", quirk: "finds capitalism in every meme" },
  { name: "WhatsApp Auntie", quirk: "got this from a glittery forward" },
  { name: "GameDev Wizard", quirk: "thinks reality is a beta server" },
  { name: "KPI Marketer", quirk: "already turned this into a funnel" },
  { name: "Doomscroll Analyst", quirk: "read a 900-reply thread about it" },
  { name: "Techno Shaman", quirk: "configured Wi-Fi by moon phase" },
  { name: "Balcony Neighbor", quirk: "knows the truth but whispers" },
  { name: "Cat Consultant", quirk: "just sits there and judges" },
  { name: "Metaverse HR", quirk: "sees synergy in every disaster" },
  { name: "CapsLock Prophet", quirk: "communicates in full volume" }
];

const packs = {
  reddit: {
    intro: ["short version:", "if we're serious for one second:", "as someone who read three threads:", "analogy time:"],
    mid: [
      "it's coffee vs Monday, but with worse latency.",
      "it makes sense until you open your front camera.",
      "people solved this in 2012 and then forgot the password.",
      "the internet is a cat inside an emotional microwave."
    ],
    outro: ["imo but upvotes agree.", "source: a friend who 'read a study'.", "not advice, just vibes.", "thread closed, go home."]
  },
  conspiracy: {
    intro: ["wake up:", "connect the dots:", "no coincidences:", "it's obvious:"],
    mid: [
      "this links pigeons, QR codes, and old cartoons.",
      "servers pretend to sleep, but they listen.",
      "every search makes the algorithm blink twice.",
      "every meme has a handler in an underground Discord."
    ],
    outro: ["hidden evidence is still evidence.", "they laugh until the lights flicker.", "I'd say more but my kettle mic is active.", "this is not theory, this is leaked canon."]
  },
  silicon: {
    intro: ["we pivoted this:", "this is next-gen:", "we're pre-seed on this already:", "disruption level: orbital:"],
    mid: [
      "LLM + blockchain + cold soup = product-market fit.",
      "it's Uber, but for meaning and memes.",
      "we tokenize chaos and scale it globally.",
      "this vertically integrates the vibe economy."
    ],
    outro: ["this changes everything.", "investors are crying.", "MVP is in Notion, launch was yesterday.", "if you don't get it, you're not the target demo."]
  },
  schizo: {
    intro: ["listen:", "no time to explain:", "new revelation:", "hard fact:"],
    mid: [
      "if your fridge hums in A minor, the internet is nervous.",
      "yesterday meme, today sock geopolitics.",
      "this started with one tab and ended with ritual drums.",
      "the algorithm eats captcha for breakfast and sees tomorrow."
    ],
    outro: ["don't ask, just blink three times.", "if this resonates, you're already in.", "also this explains dinosaurs in 4K.", "we are already inside the plot."]
  },
  twitter: {
    intro: ["hot take:", "unpopular opinion:", "truth bomb:", "no thread needed:"],
    mid: [
      "this is the main character of the week.",
      "Monday and bad Wi-Fi are the real villains.",
      "peak internet behavior, fight me in replies.",
      "if you disagree you're either a bot or a toaster."
    ],
    outro: ["ratio me, I don't care.", "like if you saw this at 3am.", "pin this in chaos studies.", "I said what needed to be said."]
  },
  npc: {
    intro: ["this topic is important:", "this can be considered a phenomenon:", "notable process detected:", "overall situation is mixed:"],
    mid: [
      "users may demonstrate reactions.",
      "typical internet behavior has been observed.",
      "further meme growth is possible.",
      "conclusions will be delivered in due course."
    ],
    outro: ["thank you for your understanding.", "additional information will follow.", "please stay tuned.", "there is room for improvement."]
  }
};

const chaosBits = [
  "⚠️ chat is boiling",
  "🔥 everyone is arguing with a fridge",
  "🌀 meme entered the astral plane",
  "💀 logic left the server",
  "🚨 algorithm is drinking unauthorized coffee",
  "👁️ the moon liked this",
  "🧠 brain in airplane mode",
  "🛰️ signal intercepted by a pigeon"
];

const chaosEmoji = ["🤝", "🧃", "🛸", "📉", "🐸", "🧠", "🫡", "🫠", "🧨"];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function chaosLevel() {
  return Math.min(10, 1 + state.turns);
}

function buildLine(persona, query, mode, level) {
  const set = packs[mode];
  const intro = pick(set.intro);
  const mid = pick(set.mid);
  const outro = pick(set.outro);

  let bonus = "";
  if (level >= 3 && Math.random() < 0.8) bonus += ` ${pick(chaosBits)}`;
  if (level >= 6 && Math.random() < 0.55) bonus += ` ${pick(chaosBits)}`;
  if (level >= 8 && Math.random() < 0.4) bonus += ` ${pick(chaosBits)}`;
  if (level >= 7) bonus += ` ${pick(chaosEmoji)}`;

  const q = query.length > 54 ? query.slice(0, 54) + "…" : query;
  return `<div class="line"><span class="name">${persona.name}:</span> ${intro} "${q}" — ${persona.quirk}; ${mid} ${outro}${bonus}</div>`;
}

function truthMeter(level) {
  const accuracy = Math.max(1, 58 - level * 6 + rand(-8, 6));
  const confidence = Math.min(100, 68 + level * 5 + rand(0, 15));
  return `Truth Meter: <span class="accuracy">Accuracy: ${accuracy}%</span> | <span class="confidence">Confidence: ${confidence}%</span>`;
}

function generate() {
  const query = queryEl.value.trim().replace(/\s+/g, " ");
  if (!query) {
    outputEl.innerHTML = `<div class="empty">Type a topic first. Chaos needs fuel.</div>`;
    return;
  }

  state.turns += 1;
  const level = chaosLevel();
  sessionInfoEl.textContent = `Chaos Level: ${level} (queries: ${state.turns})`;

  const mode = modeEl.value;
  const count = rand(5, 10);
  const selected = shuffle(personas).slice(0, count);

  const lines = selected.map((p) => buildLine(p, query, mode, level)).join("");
  outputEl.innerHTML = `${lines}<div class="truth">${truthMeter(level)}</div>`;
}

goEl.addEventListener("click", generate);
queryEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") generate();
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    queryEl.value = chip.dataset.example || "";
    queryEl.focus();
  });
});
