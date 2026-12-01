const questionData = [
  { number: 1, files: ["1.png"], type: "choice", answer: "E", hint: "Alternativa E." },
  { number: 2, files: ["2.png"], type: "choice", answer: "C", hint: "Alternativa C." },
  { number: 3, files: ["3.png"], type: "choice", answer: "B", hint: "Alternativa B." },
  { number: 4, files: ["4.png"], type: "choice", answer: "D", hint: "Alternativa D." },
  {
    number: 5,
    files: ["5.png"],
    type: "choice",
    answer: "D",
    hint: "D — 63 cm.",
    customChoices: {
      A: "56 cm",
      B: "60 cm",
      C: "62 cm",
      D: "63 cm",
      E: "70 cm"
    }
  },
  { number: 6, files: ["6.png"], type: "choice", answer: "C", hint: "Alternativa C." },
  {
    number: 7,
    files: ["7.png"],
    type: "choice",
    answer: "C",
    hint: "C — R$ 8.900,00.",
    customChoices: {
      A: "R$ 8.400,00",
      B: "R$ 8.600,00",
      C: "R$ 8.900,00",
      D: "R$ 9.100,00",
      E: "R$ 9.400,00"
    }
  },
  { number: 8, files: ["8.png"], type: "choice", answer: "C", hint: "Alternativa C." },
  { number: 9, files: ["9.png"], type: "choice", answer: "D", hint: "Alternativa D." },
  { number: 10, files: ["10.png"], type: "choice", answer: "E", hint: "Alternativa E." },
  { number: 11, files: ["11.png"], type: "choice", answer: "C", hint: "Alternativa C." },
  { number: 12, files: ["12.png"], type: "choice", answer: "D", hint: "Alternativa D." },
  { number: 13, files: ["13.png"], type: "choice", answer: "D", hint: "Alternativa D.", choiceCount: 4 },
  { number: 14, files: ["14.png"], type: "choice", answer: "A", hint: "Alternativa A." },
  { number: 15, files: ["15.png"], type: "choice", answer: "D", hint: "Alternativa D." },
  { number: 16, files: ["16.png"], type: "choice", answer: "D", hint: "Alternativa D." },
  { number: 17, files: ["17.png"], type: "choice", answer: "C", hint: "Alternativa C." },
  { number: 18, files: ["18.png"], type: "choice", answer: "E", hint: "Alternativa E." },
  { number: 19, files: ["19.png"], type: "choice", answer: "D", hint: "Alternativa D." },
  { number: 20, files: ["20.png"], type: "choice", answer: "C", hint: "Alternativa C." },
  { number: 21, files: ["21.png"], type: "choice", answer: "D", hint: "Alternativa D." },
  {
    number: 22,
    files: ["22.png"],
    type: "choice",
    answer: "E",
    hint: "E — casa 5.",
    customChoices: {
      A: "Casa 1",
      B: "Casa 2",
      C: "Casa 3",
      D: "Casa 4",
      E: "Casa 5"
    }
  },
  { number: 23, files: ["23.png"], type: "choice", answer: "C", hint: "Alternativa C.", choiceCount: 4 },
  { number: 24, files: ["24.png"], type: "choice", answer: "B", hint: "Alternativa B." },
  {
    number: 25,
    files: ["25.png"],
    type: "choice",
    answer: "D",
    hint: "D — 19.250 pessoas.",
    customChoices: {
      A: "18.500 pessoas",
      B: "19.000 pessoas",
      C: "19.125 pessoas",
      D: "19.250 pessoas",
      E: "20.000 pessoas"
    }
  },
  { number: 26, files: ["26.1.png", "26.2.png"], type: "choice", answer: "A", hint: "Alternativa A." },
  { number: 27, files: ["27.png", "27.1.png"], type: "choice", answer: "A", hint: "Alternativa A." },
  { number: 28, files: ["28.png"], type: "choice", answer: "B", hint: "Alternativa B.", choiceCount: 4 },
  { number: 29, files: ["29.png"], type: "choice", answer: "C", hint: "Alternativa C." },
  {
    number: 30,
    files: ["30.png"],
    type: "choice",
    answer: "A",
    hint: "A — 20 cm e 2√91 cm.",
    cropRight: true,
    customChoices: {
      A: "20 cm e 2√91 cm",
      B: "20 cm e 2√73 cm",
      C: "18 cm e 2√91 cm",
      D: "16 cm e 2√91 cm",
      E: "20 cm e 6√3 cm"
    }
  },
  { number: 31, files: ["31.png"], type: "choice", answer: "C", hint: "Alternativa C." },
  { number: 32, files: ["32.png"], type: "choice", answer: "D", hint: "Alternativa D." },
  { number: 33, files: ["33.png"], type: "choice", answer: "C", hint: "Alternativa C." },
  {
    number: 34,
    files: ["34.png"],
    type: "choice",
    answer: "B",
    hint: "B — 54 m³.",
    cropRight: true,
    customChoices: {
      A: "48 m³",
      B: "54 m³",
      C: "60 m³",
      D: "66 m³",
      E: "72 m³"
    }
  },
  { number: 35, files: ["35.png"], type: "choice", answer: "B", hint: "Alternativa B." }
];

const elements = {
  title: document.querySelector("#question-title"),
  round: document.querySelector("#round-label"),
  progress: document.querySelector(".progress-track"),
  progressFill: document.querySelector("#progress-fill"),
  media: document.querySelector("#question-media"),
  instructions: document.querySelector("#answer-instructions"),
  controls: document.querySelector("#answer-controls"),
  feedback: document.querySelector("#feedback"),
  hintButton: document.querySelector("#hint-button"),
  hint: document.querySelector("#hint"),
  next: document.querySelector("#next-button"),
  answered: document.querySelector("#answered-count"),
  correct: document.querySelector("#correct-count"),
  imageDialog: document.querySelector("#image-dialog"),
  imageDialogContent: document.querySelector("#image-dialog-content"),
  closeImageDialog: document.querySelector("#close-image-dialog")
};

const letters = ["A", "B", "C", "D", "E"];
let deck = [];
let deckPosition = 0;
let roundNumber = 1;
let answeredCount = 0;
let correctCount = 0;
let currentQuestion = null;
let submitted = false;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function startNewRound(lastQuestionNumber) {
  deck = shuffle(questionData);
  if (deck.length > 1 && deck[0].number === lastQuestionNumber) {
    const swapIndex = 1 + Math.floor(Math.random() * (deck.length - 1));
    [deck[0], deck[swapIndex]] = [deck[swapIndex], deck[0]];
  }
  deckPosition = 0;
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Não foi possível carregar a imagem ${file}.`));
    image.src = `assets/questions/${encodeURIComponent(file)}`;
  });
}

function cleanQuestionImage(image, question) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new Error("Seu navegador não conseguiu preparar a imagem da questão.");
  }

  const sourceWidth = question.cropRight ? Math.floor(image.naturalWidth * 0.5) : image.naturalWidth;
  const scale = question.cropRight ? 2 : 1;
  canvas.width = sourceWidth * scale;
  canvas.height = image.naturalHeight * scale;
  context.drawImage(image, 0, 0, sourceWidth, image.naturalHeight, 0, 0, canvas.width, canvas.height);

  if (question.type === "choice") {
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const { data } = imageData;
    const rowCounts = new Uint32Array(canvas.height);
    const firstOptionX = Math.floor(canvas.width * 0.52);
    const firstScanY = Math.floor(canvas.height * 0.08);

    for (let y = firstScanY; y < canvas.height; y += 1) {
      for (let x = firstOptionX; x < canvas.width; x += 1) {
        const offset = (y * canvas.width + x) * 4;
        if (data[offset] === 231 && data[offset + 1] === 237 && data[offset + 2] === 249) {
          rowCounts[y] += 1;
        }
      }
    }

    let selectedY = -1;
    let maxCount = 0;
    for (let y = firstScanY; y < rowCounts.length; y += 1) {
      if (rowCounts[y] > maxCount) {
        maxCount = rowCounts[y];
        selectedY = y;
      }
    }

    if (maxCount >= canvas.width * 0.13) {
      const threshold = maxCount * 0.28;
      let top = selectedY;
      let bottom = selectedY;
      while (top > firstScanY && rowCounts[top - 1] >= threshold) top -= 1;
      while (bottom + 1 < rowCounts.length && rowCounts[bottom + 1] >= threshold) bottom += 1;

      for (let y = firstScanY; y < canvas.height; y += 1) {
        for (let x = firstOptionX; x < canvas.width; x += 1) {
          const offset = (y * canvas.width + x) * 4;
          if (data[offset] === 231 && data[offset + 1] === 237 && data[offset + 2] === 249) {
            data[offset] = 255;
            data[offset + 1] = 255;
            data[offset + 2] = 255;
          }
        }
      }
      context.putImageData(imageData, 0, 0);

      const scale = canvas.width / 773;
      const centerX = canvas.width * 0.557;
      const centerY = (top + bottom) / 2;
      const radius = 11.5 * scale;
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.fillStyle = "#ffffff";
      context.fill();
      context.lineWidth = Math.max(1, scale);
      context.strokeStyle = "#cbd5e6";
      context.stroke();
    }
  }

  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `Imagem original da questão ${question.number}`);
  return canvas;
}

async function renderMedia(question) {
  elements.media.replaceChildren();
  for (const file of question.files) {
    const image = await loadImage(file);
    const canvas = cleanQuestionImage(image, question);
    const frame = document.createElement("div");
    frame.className = "question-image-frame";

    const zoomButton = document.createElement("button");
    zoomButton.className = "question-zoom-button";
    zoomButton.type = "button";
    zoomButton.textContent = "Ampliar imagem";
    zoomButton.setAttribute("aria-label", `Ampliar imagem da questão ${question.number}`);
    zoomButton.addEventListener("click", () => openImageDialog(canvas));

    frame.append(canvas, zoomButton);
    elements.media.append(frame);
  }
}

function openImageDialog(canvas) {
  const image = document.createElement("img");
  image.className = "expanded-question-image";
  image.alt = canvas.getAttribute("aria-label");
  image.src = canvas.toDataURL("image/png");
  elements.imageDialogContent.replaceChildren(image);
  elements.imageDialog.showModal();
}

elements.closeImageDialog.addEventListener("click", () => {
  elements.imageDialog.close();
});

elements.imageDialog.addEventListener("click", (event) => {
  if (event.target === elements.imageDialog) {
    elements.imageDialog.close();
  }
});

function createChoiceButton(letter, label) {
  const button = document.createElement("button");
  button.className = "choice-button";
  button.type = "button";
  button.dataset.answer = letter;
  button.setAttribute("aria-pressed", "false");

  const marker = document.createElement("span");
  marker.className = "choice-letter";
  marker.textContent = letter;
  const text = document.createElement("span");
  text.className = "choice-label";
  text.textContent = label;
  button.append(marker, text);
  button.addEventListener("click", () => submitChoice(letter));
  return button;
}

function renderControls(question) {
  elements.controls.replaceChildren();
  elements.feedback.textContent = "";
  elements.feedback.className = "feedback";
  elements.hint.hidden = true;
  elements.hint.textContent = "";
  elements.hintButton.disabled = false;
  elements.next.hidden = true;
  submitted = false;

  elements.instructions.textContent = question.customChoices
    ? "Alternativas em texto para esta questão."
    : "Leia as alternativas na imagem e escolha a letra correspondente.";
  letters.slice(0, question.choiceCount || letters.length).forEach((letter) => {
    const label = question.customChoices
      ? question.customChoices[letter]
      : `Alternativa ${letter}`;
    elements.controls.append(createChoiceButton(letter, label));
  });
}

async function showQuestion() {
  if (deckPosition >= deck.length) {
    const lastNumber = currentQuestion ? currentQuestion.number : -1;
    startNewRound(lastNumber);
    roundNumber += 1;
  }

  currentQuestion = deck[deckPosition];
  elements.title.textContent = `Questão ${String(currentQuestion.number).padStart(2, "0")}`;
  elements.round.textContent = `Rodada ${roundNumber} · Questão ${deckPosition + 1} de ${questionData.length}`;
  elements.progress.setAttribute("aria-valuenow", String(deckPosition));
  elements.progressFill.style.width = `${(deckPosition / questionData.length) * 100}%`;
  renderControls(currentQuestion);

  try {
    await renderMedia(currentQuestion);
  } catch (error) {
    elements.media.replaceChildren();
    const message = document.createElement("p");
    message.className = "media-error";
    message.textContent = error.message;
    elements.media.append(message);
  }
}

function markChoice(choice, correct) {
  const buttons = [...elements.controls.querySelectorAll(".choice-button")];
  buttons.forEach((button) => {
    button.disabled = true;
    if (button.dataset.answer === choice) {
      button.classList.add(correct ? "is-correct" : "is-incorrect");
      button.setAttribute("aria-pressed", "true");
    }
    if (!correct && button.dataset.answer === currentQuestion.answer) {
      button.classList.add("is-correct");
    }
  });
}

function showResult(correct) {
  submitted = true;
  answeredCount += 1;
  if (correct) correctCount += 1;
  elements.answered.textContent = String(answeredCount);
  elements.correct.textContent = String(correctCount);
  elements.progress.setAttribute("aria-valuenow", String(deckPosition + 1));
  elements.progressFill.style.width = `${((deckPosition + 1) / questionData.length) * 100}%`;
  elements.feedback.textContent = correct ? "Correta! Mandou bem." : "Não foi dessa vez. Confira a questão e tente a próxima.";
  elements.feedback.classList.add(correct ? "is-correct" : "is-incorrect");
  elements.next.hidden = false;
}

function submitChoice(choice) {
  if (submitted) return;
  const correct = choice === currentQuestion.answer;
  markChoice(choice, correct);
  showResult(correct);
}

elements.hintButton.addEventListener("click", () => {
  elements.hint.textContent = `Gabarito: ${currentQuestion.hint}`;
  elements.hint.hidden = false;
  elements.hintButton.disabled = true;
});

elements.next.addEventListener("click", () => {
  deckPosition += 1;
  showQuestion();
});

startNewRound(-1);
showQuestion();
