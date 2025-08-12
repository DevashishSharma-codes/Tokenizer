class Tokenizer {
  constructor() {
    this.vocab = {};
    this.inverseVocab = {};
    this.specialTokens = [];
  }

  learn(text) {
    const words = text.split(/\s+/).filter(Boolean);
    let id = Object.keys(this.vocab).length;
    words.forEach(w => {
      if (!(w in this.vocab)) {
        this.vocab[w] = id;
        this.inverseVocab[id] = w;
        id++;
      }
    });
    this.specialTokens.forEach(tok => {
      if (!(tok in this.vocab)) {
        this.vocab[tok] = id;
        this.inverseVocab[id] = tok;
        id++;
      }
    });
  }

  encode(text) {
    const words = text.split(/\s+/).filter(Boolean);
    return words.map(w => this.vocab[w] ?? "[UNK]");
  }

  decode(ids) {
    return ids.map(id => this.inverseVocab[id] ?? "[UNK]").join(" ");
  }

  addSpecial(token) {
    if (!this.specialTokens.includes(token)) {
      this.specialTokens.push(token);
    }
  }
}

const tokenizer = new Tokenizer();

const inputText = document.getElementById("inputText");
const learnBtn = document.getElementById("learnBtn");
const vocabTable = document.getElementById("vocabTable");
const encodeBtn = document.getElementById("encodeBtn");
const encodedOutput = document.getElementById("encodedOutput");
const decodeBtn = document.getElementById("decodeBtn");
const decodedOutput = document.getElementById("decodedOutput");
const specialTokenInput = document.getElementById("specialToken");
const addSpecialBtn = document.getElementById("addSpecial");
const specialList = document.getElementById("specialList");

function updateVocabTable() {
  vocabTable.innerHTML = "<tr><th>Token</th><th>ID</th></tr>";
  for (const [token, id] of Object.entries(tokenizer.vocab)) {
    vocabTable.innerHTML += `<tr><td>${token}</td><td>${id}</td></tr>`;
  }
}

learnBtn.addEventListener("click", () => {
  tokenizer.learn(inputText.value);
  updateVocabTable();
});

encodeBtn.addEventListener("click", () => {
  const ids = tokenizer.encode(inputText.value);
  encodedOutput.textContent = JSON.stringify(ids, null, 2);
});

decodeBtn.addEventListener("click", () => {
  try {
    const ids = JSON.parse(encodedOutput.textContent);
    decodedOutput.textContent = tokenizer.decode(ids);
  } catch {
    decodedOutput.textContent = "Invalid ID list!";
  }
});

addSpecialBtn.addEventListener("click", () => {
  const tok = specialTokenInput.value.trim();
  if (tok) {
    tokenizer.addSpecial(tok);
    const li = document.createElement("li");
    li.textContent = tok;
    specialList.appendChild(li);
    specialTokenInput.value = "";
  }
});
