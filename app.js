const form = document.querySelector("#excuse-form");
const situationInput = document.querySelector("#situation");
const countInput = document.querySelector("#count");
const results = document.querySelector("#results");
const statusLabel = document.querySelector("#status");
const AI_API = "https://jadgpt.onrender.com/chat";

const openers = {
  credibile: [
    "Mi dispiace, ho avuto un imprevisto pratico proprio mentre stavo per muovermi",
    "Scusami, mi sono trovato a gestire una cosa urgente che non potevo rimandare",
    "Ti chiedo scusa, ho sottovalutato i tempi e poi si e' aggiunto un contrattempo",
  ],
  elegante: [
    "Mi spiace molto per il disagio, e' emersa una priorita' personale che richiedeva attenzione immediata",
    "Ti chiedo scusa: avrei preferito avvisarti prima, ma la situazione si e' chiarita solo all'ultimo",
    "Mi dispiace, oggi ho dovuto riorganizzare una questione importante con poco margine",
  ],
  divertente: [
    "Ho provato a essere puntualissimo, ma la giornata ha deciso di improvvisare",
    "Avevo tutto sotto controllo, poi il controllo ha presentato le dimissioni",
    "La mia tabella di marcia era bellissima, finche' la realta' non l'ha letta",
  ],
};

const closers = {
  credibile: [
    "Capisco il fastidio e mi organizzo subito per recuperare.",
    "Non volevo metterti in difficolta' e rimedio appena possibile.",
    "Mi prendo la responsabilita' e ti aggiorno con precisione.",
  ],
  elegante: [
    "Grazie per la comprensione, faro' in modo che non si ripeta.",
    "Mi scuso ancora e resto disponibile a trovare la soluzione piu' comoda.",
    "Apprezzo la pazienza e mi muovo subito per sistemare tutto.",
  ],
  divertente: [
    "Prometto che la prossima volta arrivo con un piano B meno teatrale.",
    "Sto gia' lavorando al riscatto, possibilmente senza effetti speciali.",
    "Mi faccio perdonare con una versione piu' affidabile di me.",
  ],
};

const contexts = [
  {
    keys: ["ritardo", "tardi", "in ritardo", "traffico", "treno", "metro", "bus"],
    detail: "c'e' stato un problema di spostamenti che ha fatto saltare i tempi previsti",
  },
  {
    keys: ["lavoro", "riunione", "capo", "ufficio", "collega", "email", "scadenza"],
    detail: "una questione di lavoro si e' allungata oltre il previsto",
  },
  {
    keys: ["cena", "appuntamento", "amico", "amica", "famiglia", "festa"],
    detail: "si e' sovrapposto un impegno personale che ho dovuto chiudere prima di uscire",
  },
  {
    keys: ["compito", "studio", "universita", "scuola", "esame", "lezione"],
    detail: "ho avuto un problema di organizzazione con materiali e tempi di studio",
  },
  {
    keys: ["messaggio", "chiamata", "rispondere", "telefono", "whatsapp"],
    detail: "sono rimasto incastrato lontano dal telefono piu' del previsto",
  },
];

const neutralDetails = [
  "si e' creata una sovrapposizione che ho gestito male",
  "ho dovuto sistemare una cosa urgente prima di poter rispondere bene",
  "la giornata ha preso una piega diversa da quella che avevo programmato",
  "mi sono accorto troppo tardi che i tempi non stavano piu' tornando",
];

function findDetail(text) {
  const normalized = text.toLowerCase();
  const match = contexts.find((context) => context.keys.some((key) => normalized.includes(key)));
  if (match) return match.detail;
  return neutralDetails[Math.floor(Math.random() * neutralDetails.length)];
}

function makeExcuse(text, tone, index) {
  const opener = openers[tone][(index + text.length) % openers[tone].length];
  const closer = closers[tone][(index * 2 + text.length) % closers[tone].length];
  const detail = findDetail(text);
  const sentence = `${opener}: ${detail}. ${closer}`;

  if (tone === "divertente" && index % 2 === 1) {
    return `${sentence} In mia difesa, almeno la scusa e' arrivata puntuale.`;
  }

  if (tone === "elegante" && index % 2 === 0) {
    return `${sentence} Preferisco dirtelo con chiarezza piuttosto che inventare dettagli inutili.`;
  }

  return sentence;
}

function buildAIPrompt(text, tone, count) {
  return [
    "Sei TUTTESCUSE, un assistente che genera scuse credibili e adatte al contesto.",
    `Situazione dell'utente: ${text}`,
    `Tono richiesto: ${tone}.`,
    `Numero di scuse da fornire: ${count}.`,
    "Rispondi solo con le scuse, una per riga.",
    "Non aggiungere introduzioni, titoli, markdown, numeri o spiegazioni.",
    "Ogni scusa deve essere naturale, breve e pronta da copiare.",
  ].join("\n");
}

function cleanAIResponse(responseText, count) {
  const lines = responseText
    .split("\n")
    .map((line) => line.replace(/^[-*•\d.)\s]+/, "").trim())
    .filter(Boolean);

  if (lines.length >= count) {
    return lines.slice(0, count);
  }

  const compact = responseText.trim();
  return compact ? [compact] : [];
}

async function generateWithAI(text, tone, count) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 45000);

  try {
    const response = await fetch(AI_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: buildAIPrompt(text, tone, count),
        history: [],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("AI non disponibile");
    }

    const data = await response.json();
    return cleanAIResponse(data.response || "", count);
  } finally {
    window.clearTimeout(timeout);
  }
}

function setStatus(text, mode = "ready") {
  statusLabel.textContent = text;
  statusLabel.style.color = mode === "error" ? "#9f2f17" : "#2f7d58";
}

function renderExcuses(excuses) {
  results.innerHTML = "";

  excuses.forEach((excuse, index) => {
    const card = document.createElement("article");
    card.className = "excuse-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = `Scusa ${index + 1}`;

    const copy = document.createElement("button");
    copy.className = "copy-button";
    copy.type = "button";
    copy.textContent = "Copia";
    copy.addEventListener("click", async () => {
      await navigator.clipboard.writeText(excuse);
      copy.textContent = "Copiata";
      setTimeout(() => {
        copy.textContent = "Copia";
      }, 1200);
    });

    const paragraph = document.createElement("p");
    paragraph.textContent = excuse;

    top.append(badge, copy);
    card.append(top, paragraph);
    results.append(card);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = situationInput.value.trim();
  const tone = new FormData(form).get("tone");
  const count = Number(countInput.value);

  if (text.length < 8) {
    setStatus("Serve contesto", "error");
    results.innerHTML = '<div class="empty">Aggiungi qualche dettaglio in piu.</div>';
    return;
  }

  setStatus("AI al lavoro");
  form.querySelector("button").disabled = true;

  try {
    const aiExcuses = await generateWithAI(text, tone, count);
    const excuses =
      aiExcuses.length > 0
        ? aiExcuses
        : Array.from({ length: count }, (_, index) => makeExcuse(text, tone, index));
    renderExcuses(excuses);
    setStatus("Fatto");
  } catch {
    const excuses = Array.from({ length: count }, (_, index) => makeExcuse(text, tone, index));
    renderExcuses(excuses);
    setStatus("Fallback");
  } finally {
    form.querySelector("button").disabled = false;
  }
});
