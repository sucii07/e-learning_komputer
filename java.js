/* ==================================
   NAVIGASI HALAMAN
================================== */

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const target = document.getElementById(pageId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageId);
  });
}

document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

/* ==================================
   MODE TERANG DAN GELAP
================================== */

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  const dark = document.body.classList.contains("dark-theme");

  document.getElementById("themeIcon").className =
    dark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";

  localStorage.setItem("computerTheme", dark ? "dark" : "light");
});

if (localStorage.getItem("computerTheme") === "dark") {
  document.body.classList.add("dark-theme");
  document.getElementById("themeIcon").className = "bi bi-sun-fill";
}

/* ==================================
   DATA MATERI
================================== */

const materials = [
  {
    title: "Pengertian Komputer",
    body: `
      <p>Komputer adalah perangkat elektronik yang menerima data,
      mengolah data, menyimpan data, dan menghasilkan informasi.</p>
      <p>Komputer dapat membantu manusia dalam belajar, bekerja,
      berkomunikasi, dan menyelesaikan berbagai tugas.</p>
      <strong>Contoh:</strong> komputer desktop, laptop, dan tablet.
    `
  },
  {
    title: "Perangkat Keras (Hardware)",
    body: `
      <p>Hardware adalah bagian fisik komputer yang dapat dilihat
      dan disentuh.</p>
      <ul>
        <li>Keyboard: memasukkan teks.</li>
        <li>Mouse: menggerakkan pointer.</li>
        <li>Monitor: menampilkan informasi.</li>
        <li>Printer: mencetak dokumen.</li>
        <li>CPU: menjalankan pemrosesan instruksi.</li>
      </ul>
    `
  },
  {
    title: "Perangkat Lunak (Software)",
    body: `
      <p>Software adalah program atau kumpulan instruksi yang
      digunakan untuk menjalankan komputer.</p>
      <ul>
        <li>Windows: sistem operasi.</li>
        <li>Microsoft Word: mengolah dokumen.</li>
        <li>Google Chrome: menjelajahi internet.</li>
        <li>Paint: membuat dan mengedit gambar sederhana.</li>
      </ul>
    `
  },
  {
    title: "Proses Kerja Komputer",
    body: `
      <p>Komputer bekerja melalui tiga tahapan utama:</p>
      <ul>
        <li><strong>Input:</strong> memasukkan data, misalnya mengetik.</li>
        <li><strong>Process:</strong> mengolah data oleh komputer.</li>
        <li><strong>Output:</strong> menghasilkan informasi, misalnya tampilan di monitor.</li>
      </ul>
      <p>Urutannya adalah Input → Process → Output.</p>
    `
  }
];

const materialModal = new bootstrap.Modal(
  document.getElementById("materialModal")
);

function openMaterial(index) {
  document.getElementById("materialTitle").textContent =
    materials[index].title;

  document.getElementById("materialBody").innerHTML =
    materials[index].body;

  materialModal.show();
}

/* ==================================
   DATA GAME
================================== */

const guessQuestions = [
  {
    emoji: "⌨️",
    question: "Perangkat apakah yang digunakan untuk mengetik?",
    answers: ["Monitor", "Keyboard", "Speaker", "Printer"],
    correct: 1
  },
  {
    emoji: "🖱️",
    question: "Perangkat apakah yang digunakan untuk menggerakkan pointer?",
    answers: ["Mouse", "CPU", "Monitor", "Printer"],
    correct: 0
  },
  {
    emoji: "🖥️",
    question: "Perangkat apakah yang menampilkan hasil pengolahan data?",
    answers: ["Keyboard", "Scanner", "Monitor", "Microphone"],
    correct: 2
  },
  {
    emoji: "🖨️",
    question: "Perangkat apakah yang digunakan untuk mencetak dokumen?",
    answers: ["Speaker", "Mouse", "Monitor", "Printer"],
    correct: 3
  }
];

const matchPairs = [
  { device: "⌨️ Keyboard", function: "Memasukkan teks" },
  { device: "🖥️ Monitor", function: "Menampilkan gambar" },
  { device: "🖱️ Mouse", function: "Menggerakkan pointer" },
  { device: "🖨️ Printer", function: "Mencetak dokumen" }
];

const finalQuestions = [
  {
    question: "Manakah yang termasuk perangkat lunak?",
    answers: ["Keyboard", "Windows", "Monitor", "Mouse"],
    correct: 1
  },
  {
    question: "Apa fungsi utama CPU?",
    answers: [
      "Mengolah data dan instruksi",
      "Mencetak dokumen",
      "Menampilkan gambar",
      "Mengeluarkan suara"
    ],
    correct: 0
  },
  {
    question: "Manakah contoh perangkat input?",
    answers: ["Monitor", "Printer", "Keyboard", "Speaker"],
    correct: 2
  },
  {
    question: "Apa hasil dari proses pengolahan data komputer?",
    answers: ["Input", "Informasi", "Keyboard", "Perangkat keras"],
    correct: 1
  }
];

/* ==================================
   VARIABEL GAME
================================== */

let student = "";
let totalScore = 0;
let currentLevel = 1;
let questionIndex = 0;
let levelScore = 0;
let completedLevels = [];
let selectedMatch = null;
let matchedCount = 0;
let orderItems = [];
let timerValue = 30;
let timerInterval = null;
let finalQuestionIndex = 0;
let finalCorrect = 0;

const nameModal = new bootstrap.Modal(
  document.getElementById("nameModal")
);

/* ==================================
   MEMULAI GAME
================================== */

function openNameForm() {
  document.getElementById("studentName").value = "";
  document.getElementById("nameError").textContent = "";
  nameModal.show();
}

function startGame() {
  const input = document.getElementById("studentName");
  const error = document.getElementById("nameError");

  student = input.value.trim();

  if (student.length < 2) {
    error.textContent = "Masukkan nama minimal 2 karakter.";
    input.focus();
    return;
  }

  error.textContent = "";

  document.getElementById("nameModal").addEventListener(
    "hidden.bs.modal",
    function () {
      totalScore = 0;
      completedLevels = [];

      document.getElementById("gameIntro").classList.add("d-none");
      document.getElementById("playScreen").classList.add("d-none");
      document.getElementById("finishScreen").classList.add("d-none");
      document.getElementById("levelScreen").classList.remove("d-none");

      document.getElementById("welcomePlayer").textContent =
        "Halo, " + student + "!";

      updateLevelScreen();
      showPage("gamePage");
    },
    { once: true }
  );

  nameModal.hide();
}

document.getElementById("studentName").addEventListener("keydown", event => {
  if (event.key === "Enter") startGame();
});

/* ==================================
   PEMILIHAN LEVEL
================================== */

function updateLevelScreen() {
  document.getElementById("totalScore").textContent = totalScore;

  for (let i = 1; i <= 4; i++) {
    const card = document.getElementById("levelCard" + i);
    const status = document.getElementById("levelStatus" + i);

    const completed = completedLevels.includes(i);
    const unlocked = i === 1 || completedLevels.includes(i - 1);

    card.disabled = !unlocked || completed;
    card.classList.toggle("completed", completed);

    status.textContent = completed
      ? "✓ Selesai"
      : unlocked ? "▶ Mainkan" : "🔒 Terkunci";
  }
}

function startLevel(level) {
  if (level > 1 && !completedLevels.includes(level - 1)) return;
  if (completedLevels.includes(level)) return;

  clearInterval(timerInterval);

  currentLevel = level;
  questionIndex = 0;
  levelScore = 0;
  selectedMatch = null;
  matchedCount = 0;

  document.getElementById("levelScreen").classList.add("d-none");
  document.getElementById("finishScreen").classList.add("d-none");
  document.getElementById("playScreen").classList.remove("d-none");

  document.getElementById("playScore").textContent = totalScore;
  document.getElementById("gameFeedback").textContent = "";

  const titles = {
    1: "Tebak Gambar",
    2: "Cocokkan Perangkat",
    3: "Susun Alur Komputer",
    4: "Tantangan Akhir"
  };

  document.getElementById("activeLevelLabel").textContent =
    "LEVEL 0" + level;

  document.getElementById("activeLevelTitle").textContent =
    titles[level];

  if (level === 1) showGuessQuestion();
  if (level === 2) showMatchingGame();
  if (level === 3) showOrderGame();
  if (level === 4) startFinalChallenge();
}

/* ==================================
   LEVEL 1 - TEBAK GAMBAR
================================== */

function showGuessQuestion() {
  const data = guessQuestions[questionIndex];

  updateProgress(questionIndex + 1, guessQuestions.length);

  let html = `
    <div class="challenge-title">Tebak Perangkat Komputer!</div>
    <p class="challenge-description">
      Perhatikan gambar berikut dan pilih nama perangkat yang tepat.
    </p>
    <div class="guess-picture">${data.emoji}</div>
    <h6 class="fw-bold">${data.question}</h6>
    <div class="game-options">
  `;

  data.answers.forEach((answer, index) => {
    html += `
      <button class="game-option" onclick="answerGuess(${index})">
        ${String.fromCharCode(65 + index)}. ${answer}
      </button>
    `;
  });

  html += "</div>";
  document.getElementById("challengeArea").innerHTML = html;
}

function answerGuess(index) {
  const data = guessQuestions[questionIndex];
  const buttons = document.querySelectorAll("#challengeArea .game-option");

  buttons.forEach(button => button.disabled = true);

  if (index === data.correct) {
    levelScore += 20;
    buttons[index].classList.add("correct");
    showFeedback("Hebat! Jawaban benar. +20 poin", true);
  } else {
    buttons[index].classList.add("wrong");
    buttons[data.correct].classList.add("correct");
    showFeedback("Belum tepat. Jawaban: " + data.answers[data.correct], false);
  }

  updatePlayScore();

  setTimeout(() => {
    questionIndex++;

    if (questionIndex < guessQuestions.length) {
      showGuessQuestion();
    } else {
      completeLevel();
    }
  }, 1000);
}

/* ==================================
   LEVEL 2 - MENCOCOKKAN
================================== */

function showMatchingGame() {
  updateProgress(matchedCount, matchPairs.length);

  const shuffled = matchPairs
    .map((item, index) => ({ ...item, originalIndex: index }))
    .sort(() => Math.random() - 0.5);

  let html = `
    <div class="challenge-title">Cocokkan Perangkat dengan Fungsinya!</div>
    <p class="challenge-description">
      Pilih perangkat di sebelah kiri, lalu pilih fungsi yang sesuai.
    </p>
    <div class="match-layout">
      <div class="match-column"><strong>PERANGKAT</strong>
  `;

  matchPairs.forEach((item, index) => {
    html += `
      <button class="match-item" id="device${index}"
        onclick="selectDevice(${index})">${item.device}</button>
    `;
  });

  html += `</div><div class="match-column"><strong>FUNGSI</strong>`;

  shuffled.forEach(item => {
    html += `
      <button class="match-item" id="function${item.originalIndex}"
        onclick="selectFunction(${item.originalIndex})">
        ${item.function}
      </button>
    `;
  });

  html += "</div></div>";
  document.getElementById("challengeArea").innerHTML = html;
}

function selectDevice(index) {
  if (document.getElementById("device" + index).disabled) return;

  document.querySelectorAll("#challengeArea .match-column:first-child .match-item")
    .forEach(button => button.classList.remove("selected"));

  selectedMatch = index;
  document.getElementById("device" + index).classList.add("selected");

  showFeedback("Sekarang pilih fungsi yang sesuai.", true);
}

function selectFunction(index) {
  if (selectedMatch === null) {
    showFeedback("Pilih perangkat terlebih dahulu.", false);
    return;
  }

  const deviceButton = document.getElementById("device" + selectedMatch);
  const functionButton = document.getElementById("function" + index);

  if (functionButton.disabled) return;

  if (selectedMatch === index) {
    deviceButton.classList.remove("selected");
    deviceButton.classList.add("matched");
    functionButton.classList.add("matched");

    deviceButton.disabled = true;
    functionButton.disabled = true;

    matchedCount++;
    levelScore += 20;
    selectedMatch = null;

    showFeedback("Pasangan benar! +20 poin", true);
    updatePlayScore();
    updateProgress(matchedCount, matchPairs.length);

    if (matchedCount === matchPairs.length) {
      setTimeout(completeLevel, 700);
    }
  } else {
    deviceButton.classList.remove("selected");
    selectedMatch = null;
    showFeedback("Belum cocok. Coba lagi!", false);
  }
}

/* ==================================
   LEVEL 3 - SUSUN ALUR
================================== */

function showOrderGame() {
  orderItems = [
    { name: "OUTPUT – Menghasilkan informasi", key: "output" },
    { name: "INPUT – Memasukkan data", key: "input" },
    { name: "PROCESS – Mengolah data", key: "process" }
  ];

  document.getElementById("challengeArea").innerHTML = `
    <div class="challenge-title">Susun Urutan Kerja Komputer!</div>
    <p class="challenge-description">
      Gunakan tombol panah untuk mengatur urutan dari awal sampai akhir.
    </p>
    <div class="order-list" id="orderList"></div>
    <button class="btn-main" id="checkOrderButton" onclick="checkOrder()">
      Periksa Urutan <i class="bi bi-check-circle"></i>
    </button>
  `;

  updateOrderDisplay();
  updateProgress(1, 1);
}

function updateOrderDisplay() {
  const list = document.getElementById("orderList");
  if (!list) return;

  list.innerHTML = orderItems.map((item, index) => `
    <div class="order-item">
      <span>${index + 1}. ${item.name}</span>
      <div class="order-controls">
        <button onclick="moveOrder(${index}, -1)" aria-label="Naik">↑</button>
        <button onclick="moveOrder(${index}, 1)" aria-label="Turun">↓</button>
      </div>
    </div>
  `).join("");
}

function moveOrder(index, direction) {
  const next = index + direction;

  if (next < 0 || next >= orderItems.length) return;

  [orderItems[index], orderItems[next]] =
    [orderItems[next], orderItems[index]];

  updateOrderDisplay();
}

function checkOrder() {
  const correct = ["input", "process", "output"];
  const isCorrect = orderItems.every(
    (item, index) => item.key === correct[index]
  );

  document.querySelectorAll(".order-controls button").forEach(button => {
    button.disabled = true;
  });

  document.getElementById("checkOrderButton").disabled = true;

  if (isCorrect) {
    levelScore = 80;
    showFeedback("Sempurna! Urutan Input → Process → Output benar. +80 poin", true);
  } else {
    levelScore = 0;
    showFeedback("Belum tepat. Urutan yang benar: Input → Process → Output.", false);
  }

  updatePlayScore();
  setTimeout(completeLevel, 1400);
}

/* ==================================
   LEVEL 4 - TANTANGAN AKHIR
================================== */

function startFinalChallenge() {
  finalQuestionIndex = 0;
  finalCorrect = 0;
  timerValue = 30;

  showFinalQuestion();
  timerInterval = setInterval(() => {
    timerValue--;
    updateTimerDisplay();

    if (timerValue <= 0) {
      endFinalChallenge();
    }
  }, 1000);
}

function showFinalQuestion() {
  const data = finalQuestions[finalQuestionIndex];

  updateProgress(finalQuestionIndex + 1, finalQuestions.length);

  let html = `
    <div class="timer-display" id="gameTimer">30 detik</div>
    <div class="challenge-title">Tantangan Terakhir!</div>
    <p class="challenge-description">
      Jawab pertanyaan sebelum waktu habis.
    </p>
    <h6 class="fw-bold mb-3">${data.question}</h6>
    <div class="game-options">
  `;

  data.answers.forEach((answer, index) => {
    html += `
      <button class="game-option" onclick="answerFinal(${index})">
        ${String.fromCharCode(65 + index)}. ${answer}
      </button>
    `;
  });

  html += "</div>";
  document.getElementById("challengeArea").innerHTML = html;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const timer = document.getElementById("gameTimer");
  if (!timer) return;

  timer.textContent = timerValue + " detik";
  timer.classList.toggle("warning", timerValue <= 10);
}

function answerFinal(index) {
  const data = finalQuestions[finalQuestionIndex];
  const buttons = document.querySelectorAll("#challengeArea .game-option");

  buttons.forEach(button => button.disabled = true);

  if (index === data.correct) {
    finalCorrect++;
    levelScore += 40;
    buttons[index].classList.add("correct");
    showFeedback("Benar! +40 poin", true);
  } else {
    buttons[index].classList.add("wrong");
    buttons[data.correct].classList.add("correct");
    showFeedback("Belum tepat. Jawaban: " + data.answers[data.correct], false);
  }

  updatePlayScore();

  setTimeout(() => {
    finalQuestionIndex++;

    if (finalQuestionIndex < finalQuestions.length) {
      showFinalQuestion();
    } else {
      endFinalChallenge();
    }
  }, 900);
}

function endFinalChallenge() {
  if (!timerInterval && currentLevel !== 4) return;

  clearInterval(timerInterval);
  timerInterval = null;

  document.getElementById("challengeArea").innerHTML = `
    <div class="game-symbol"><i class="bi bi-trophy-fill"></i></div>
    <div class="challenge-title">Tantangan Akhir Selesai!</div>
    <p class="challenge-description">
      Kamu menjawab ${finalCorrect} dari 4 pertanyaan dengan benar.
    </p>
    <h3 style="color:var(--maroon-light);font-weight:900">${levelScore} Poin</h3>
  `;

  showFeedback("Level terakhir selesai!", true);
  setTimeout(completeLevel, 1000);
}

/* ==================================
   FUNGSI PENDUKUNG GAME
================================== */

function updateProgress(current, total) {
  const percent = total === 0 ? 0 : (current / total) * 100;

  document.getElementById("levelProgress").style.width = percent + "%";
  document.getElementById("levelProgressText").textContent =
    "Tantangan " + current + " dari " + total;
}

function showFeedback(message, success) {
  const feedback = document.getElementById("gameFeedback");
  feedback.textContent = message;
  feedback.style.color = success ? "#23934b" : "#c33c4c";
}

function updatePlayScore() {
  document.getElementById("playScore").textContent =
    totalScore + levelScore;
}

/* ==================================
   MENYELESAIKAN LEVEL
================================== */

function completeLevel() {
  clearInterval(timerInterval);
  timerInterval = null;

  if (completedLevels.includes(currentLevel)) return;

  completedLevels.push(currentLevel);
  totalScore += levelScore;

  updateLevelScreen();

  if (currentLevel === 4) {
    saveGameResult();
    showFinalGameResult();
    return;
  }

  document.getElementById("challengeArea").innerHTML = `
    <div class="game-symbol"><i class="bi bi-check-circle-fill"></i></div>
    <div class="challenge-title">Level Berhasil Diselesaikan!</div>
    <p class="challenge-description">
      Kamu memperoleh ${levelScore} poin pada level ini.
    </p>
    <button class="btn-main" onclick="backToLevels()">
      Lanjut ke Level Berikutnya <i class="bi bi-arrow-right"></i>
    </button>
  `;

  document.getElementById("gameFeedback").textContent = "";
}

function backToLevels() {
  clearInterval(timerInterval);
  timerInterval = null;

  document.getElementById("playScreen").classList.add("d-none");
  document.getElementById("levelScreen").classList.remove("d-none");

  updateLevelScreen();
}

function exitGame() {
  clearInterval(timerInterval);
  timerInterval = null;

  document.getElementById("levelScreen").classList.add("d-none");
  document.getElementById("gameIntro").classList.remove("d-none");
  showPage("gamePage");
}

/* ==================================
   HASIL AKHIR GAME
==================*/
function saveGameResult() {
  const result = {
    name: student,
    score: totalScore,
    completedLevels: completedLevels.length
  };

  localStorage.setItem("lastComputerResult", JSON.stringify(result));
}

function showFinalGameResult() {
  document.getElementById("playScreen").classList.add("d-none");
  document.getElementById("levelScreen").classList.add("d-none");
  document.getElementById("finishScreen").classList.remove("d-none");

  document.getElementById("finishName").textContent = student;
  document.getElementById("finishScore").textContent = totalScore;

  if (totalScore >= 300) {
    document.getElementById("finishStars").textContent = "⭐⭐⭐";
    document.getElementById("finishMessage").textContent =
      "Luar biasa! Kamu menguasai materi dasar komputer!";
  } else if (totalScore >= 200) {
    document.getElementById("finishStars").textContent = "⭐⭐";
    document.getElementById("finishMessage").textContent =
      "Bagus! Terus tingkatkan pemahamanmu!";
  } else {
    document.getElementById("finishStars").textContent = "⭐";
    document.getElementById("finishMessage").textContent =
      "Tetap semangat! Terus belajar dan berlatih!";
  }

  saveGameResult();
}

function showGameResult() {
  const saved = localStorage.getItem("lastComputerResult");

  if (saved) {
    const result = JSON.parse(saved);

    document.getElementById("resultName").textContent = result.name;
    document.getElementById("resultDescription").textContent =
      "Kamu telah menyelesaikan " + result.completedLevels +
      " dari 4 level permainan.";

    document.getElementById("resultScore").textContent =
      result.score + " / 400";
  }

  document.getElementById("finishScreen").classList.add("d-none");
  document.getElementById("gameIntro").classList.remove("d-none");

  showPage("hasilPage");
}

/* ==================================
   EVALUASI PEMBELAJARAN
================================== */

const evaluationQuestions = [
  {
    question: "Apa yang dimaksud dengan komputer?",
    answers: [
      "Alat elektronik untuk mengolah data",
      "Alat untuk mencetak saja",
      "Alat untuk mendengarkan musik saja",
      "Alat untuk mengambil gambar saja"
    ],
    correct: 0
  },
  {
    question: "Manakah yang termasuk perangkat keras?",
    answers: ["Windows", "Microsoft Word", "Keyboard", "Google Chrome"],
    correct: 2
  },
  {
    question: "Manakah yang termasuk perangkat lunak?",
    answers: ["Mouse", "Windows", "Monitor", "Printer"],
    correct: 1
  },
  {
    question: "Apa urutan proses kerja komputer yang benar?",
    answers: [
      "Output - Input - Process",
      "Process - Output - Input",
      "Input - Process - Output",
      "Input - Output - Process"
    ],
    correct: 2
  },
  {
    question: "Perangkat yang menampilkan informasi adalah ...",
    answers: ["Keyboard", "Mouse", "Monitor", "Scanner"],
    correct: 2
  }
];

let evaluationIndex = 0;
let evaluationScore = 0;

function startEvaluation() {
  evaluationIndex = 0;
  evaluationScore = 0;
  showEvaluationQuestion();
}

function showEvaluationQuestion() {
  const data = evaluationQuestions[evaluationIndex];

  document.querySelector("#evaluasiPage .page-heading").innerHTML = `
    <span class="eyebrow">EVALUASI PEMBELAJARAN</span>
    <h2>Pertanyaan ${evaluationIndex + 1} dari ${evaluationQuestions.length}</h2>
    <p>Pilih satu jawaban yang paling tepat.</p>
  `;

  const card = document.querySelector(
    "#evaluasiPage .evaluation-card"
  );

  card.innerHTML = `
    <h3>${data.question}</h3>
    <div class="game-options">
      ${data.answers.map((answer, index) => `
        <button class="game-option" onclick="answerEvaluation(${index})">
          ${String.fromCharCode(65 + index)}. ${answer}
        </button>
      `).join("")}
    </div>
    <p class="mt-3">
      Nilai akan ditampilkan setelah semua pertanyaan selesai.
    </p>
  `;

  showPage("evaluasiPage");
}

function answerEvaluation(index) {
  const data = evaluationQuestions[evaluationIndex];

  document.querySelectorAll("#evaluasiPage .game-option").forEach(button => {
    button.disabled = true;
  });

  if (index === data.correct) {
    evaluationScore += 20;
  }

  setTimeout(() => {
    evaluationIndex++;

    if (evaluationIndex < evaluationQuestions.length) {
      showEvaluationQuestion();
    } else {
      showEvaluationResult();
    }
  }, 500);
}

function showEvaluationResult() {
  document.querySelector("#evaluasiPage .page-heading").innerHTML = `
    <span class="eyebrow">HASIL EVALUASI</span>
    <h2>Evaluasi Selesai!</h2>
    <p>Terima kasih sudah mengerjakan latihan.</p>
  `;

  document.querySelector("#evaluasiPage .evaluation-card").innerHTML = `
    <div class="evaluation-icon">
      <i class="bi bi-award"></i>
    </div>
    <h3>Nilai Kamu</h3>
    <div class="result-score">${evaluationScore} / 100</div>
    <p>
      ${evaluationScore >= 80
        ? "Bagus sekali! Pertahankan pemahamanmu."
        : "Tetap semangat dan pelajari kembali materinya."}
    </p>
    <button class="btn-main" onclick="showPage('materiPage')">
      Pelajari Materi Lagi
    </button>
  `;

  showPage("evaluasiPage");
}