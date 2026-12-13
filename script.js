
const topics = [
  {
    id: "phone",
    icon: "☎️",
    name: { uz: "Telefon", ru: "Телефон" },
    inventor: { uz: "Alexander Graham Bell", ru: "Александр Грэм Белл" },
    year: "1876-yil / 1876 год",
    yearAnswer: "1876",
    purpose: {
      uz: "Odamlarga uzoq masofadan ovoz orqali muloqot qilish imkonini beradi.",
      ru: "Позволяет людям общаться голосом на расстоянии."
    },
    type: {
      uz: "Aloqa vositasi",
      ru: "Средство связи"
    },
    history: {
      uz: "1876-yilda Alexander Graham Bell telefon uchun patent oldi. Telefon aloqa tarixidagi muhim ixtirolardan biriga aylandi.",
      ru: "В 1876 году Александр Грэм Белл получил патент на телефон. Телефон стал одним из важных изобретений в истории связи."
    },
    fact: {
      uz: "Bell telefon uchun patent olganidan so‘ng, telefon aloqasi tez rivojlana boshladi.",
      ru: "После получения Беллом патента телефонная связь начала быстро развиваться."
    }
  },
  {
    id: "computer",
    icon: "💻",
    name: { uz: "Kompyuter", ru: "Компьютер" },
    inventor: { uz: "Charles Babbage", ru: "Чарльз Бэббидж" },
    year: "1837-yil / 1837 год",
    yearAnswer: "1837",
    purpose: {
      uz: "Ma’lumotlarni qayta ishlash, hisoblash va turli vazifalarni bajarish uchun ishlatiladi.",
      ru: "Используется для обработки информации, вычислений и выполнения различных задач."
    },
    type: {
      uz: "Hisoblash va axborot qurilmasi",
      ru: "Вычислительное и информационное устройство"
    },
    history: {
      uz: "Charles Babbage 1837-yilda Analitik mashina loyihasini ishlab chiqdi. Shu sababli u ko‘pincha kompyuterning otasi deb ataladi.",
      ru: "В 1837 году Чарльз Бэббидж разработал проект Аналитической машины. Поэтому его часто называют отцом компьютера."
    },
    fact: {
      uz: "Zamonaviy kompyuterlar bitta inson tomonidan emas, ko‘plab olimlar va muhandislar mehnati bilan rivojlangan.",
      ru: "Современные компьютеры развивались благодаря труду многих учёных и инженеров, а не одного человека."
    }
  },
  {
    id: "tv",
    icon: "📺",
    name: { uz: "Televizor", ru: "Телевизор" },
    inventor: { uz: "John Logie Baird", ru: "Джон Логи Бэрд" },
    year: "1926-yil / 1926 год",
    yearAnswer: "1926",
    purpose: {
      uz: "Tasvir va ovozni tomoshabinlarga uzatish uchun ishlatiladi.",
      ru: "Используется для передачи изображения и звука зрителям."
    },
    type: {
      uz: "Tasvir va ovoz uzatish qurilmasi",
      ru: "Устройство передачи изображения и звука"
    },
    history: {
      uz: "John Logie Baird 1926-yilda ishlaydigan televizion tizimlardan birini namoyish etdi. Elektron televizor rivojiga boshqa ixtirochilar ham katta hissa qo‘shgan.",
      ru: "В 1926 году Джон Логи Бэрд продемонстрировал одну из работающих телевизионных систем. Другие изобретатели также внесли большой вклад в развитие электронного телевидения."
    },
    fact: {
      uz: "Televizorlar dastlab mexanik tizimlardan boshlangan, keyinchalik elektron texnologiyalar rivojlangan.",
      ru: "Первые телевизоры использовали механические системы, позднее развились электронные технологии."
    }
  },
  {
    id: "plane",
    icon: "✈️",
    name: { uz: "Samolyot", ru: "Самолёт" },
    inventor: { uz: "Orville va Wilbur Wright", ru: "Орвилл и Уилбур Райт" },
    year: "1903-yil / 1903 год",
    yearAnswer: "1903",
    purpose: {
      uz: "Odamlar va yuklarni havo orqali bir joydan boshqa joyga tashiydi.",
      ru: "Перевозит людей и грузы по воздуху из одного места в другое."
    },
    type: {
      uz: "Havo transporti",
      ru: "Воздушный транспорт"
    },
    history: {
      uz: "Aka-uka Raytlar 1903-yilda dvigatelli va boshqariladigan samolyot bilan muvaffaqiyatli parvozni amalga oshirdi.",
      ru: "В 1903 году братья Райт совершили успешный полёт на самолёте с двигателем и управлением."
    },
    fact: {
      uz: "Samolyotlarning rivojlanishi dunyo bo‘ylab uzoq masofalarga sayohat qilishni osonlashtirdi.",
      ru: "Развитие самолётов упростило путешествия на большие расстояния по всему миру."
    }
  },
  {
    id: "washer",
    icon: "🧺",
    name: { uz: "Kir yuvish mashinasi", ru: "Стиральная машина" },
    inventor: { uz: "Alva J. Fisher", ru: "Алва Дж. Фишер" },
    year: "1908-yil / 1908 год",
    yearAnswer: "1908",
    purpose: {
      uz: "Kiyimlarni suv va yuvish vositasi yordamida yuvish uchun ishlatiladi.",
      ru: "Используется для стирки одежды с помощью воды и моющего средства."
    },
    type: {
      uz: "Maishiy texnika",
      ru: "Бытовая техника"
    },
    history: {
      uz: "Alva J. Fisher 1908-yilda elektr yordamida ishlaydigan Thor kir yuvish mashinasini yaratgan. Undan oldin ham qo‘lda ishlaydigan mashinalar mavjud edi.",
      ru: "В 1908 году Алва Дж. Фишер создал электрическую стиральную машину Thor. До неё существовали и машины с ручным приводом."
    },
    fact: {
      uz: "Elektr kir yuvish mashinalari uy ishlarini yengillashtirishga yordam berdi.",
      ru: "Электрические стиральные машины помогли облегчить домашнюю работу."
    }
  }
];

const text = {
  uz: {
    welcome: "Texnikalar tarixi va buyuk ixtirolar olamiga sayohat!",
    explore: "MAVZULARNI KO‘RISH →",
    topics: "Texnikalar tarixi",
    subtitle: "O‘rganish uchun mavzuni tanlang",
    inventor: "Ixtirochi yoki asoschisi",
    year: "Tarixiy sana",
    start: "TESTNI BOSHLASH →",
    back: "← MAVZULARGA",
    time: "VAQT",
    score: "BALL",
    record: "REKORD",
    question: "SAVOL",
    correct: "✓ To‘g‘ri javob!",
    wrong: "✕ Noto‘g‘ri javob!",
    timeout: "Vaqt tugadi!",
    quit: "✕ TESTDAN CHIQISH",
    finished: "TEST YAKUNLANDI",
    result: "Natijangiz",
    excellent: "Ajoyib natija!",
    good: "Yaxshi natija!",
    keep: "Yana mashq qiling!",
    right: "TO‘G‘RI",
    wrongCount: "XATO",
    percent: "NATIJA",
    retry: "QAYTA ISHLASH ↻",
    home: "BOSH SAHIFA",
    questionWord: "Savol",
    questions: "20 ta savol",
    read: "Ma’lumotni o‘qing va bilimingizni sinab ko‘ring.",
    questionTypes: [
      "Bu texnikaning ixtirochisi yoki asoschisi kim?",
      "Ushbu texnika tarixida qaysi yil muhim hisoblanadi?",
      "Bu qurilmaning asosiy vazifasi nima?",
      "Bu texnika qaysi turga kiradi?",
      "Uning tarixi haqida qaysi ma’lumot to‘g‘ri?"
    ]
  },
  ru: {
    welcome: "Путешествие в историю техники и великих изобретений!",
    explore: "ПОСМОТРЕТЬ ТЕМЫ →",
    topics: "История техники",
    subtitle: "Выберите тему для изучения",
    inventor: "Изобретатель или основатель",
    year: "Историческая дата",
    start: "НАЧАТЬ ТЕСТ →",
    back: "← К ТЕМАМ",
    time: "ВРЕМЯ",
    score: "БАЛЛЫ",
    record: "РЕКОРД",
    question: "ВОПРОС",
    correct: "✓ Правильный ответ!",
    wrong: "✕ Неправильный ответ!",
    timeout: "Время вышло!",
    quit: "✕ ВЫЙТИ ИЗ ТЕСТА",
    finished: "ТЕСТ ЗАВЕРШЁН",
    result: "Ваш результат",
    excellent: "Отличный результат!",
    good: "Хороший результат!",
    keep: "Продолжайте тренироваться!",
    right: "ВЕРНО",
    wrongCount: "ОШИБКИ",
    percent: "РЕЗУЛЬТАТ",
    retry: "ПОВТОРИТЬ ↻",
    home: "НА ГЛАВНУЮ",
    questionWord: "Вопрос",
    questions: "20 вопросов",
    read: "Прочитайте информацию и проверьте свои знания.",
    questionTypes: [
      "Кто является изобретателем или основателем этой техники?",
      "Какой год важен в истории этой техники?",
      "Какова основная задача этого устройства?",
      "К какому типу относится эта техника?",
      "Какое утверждение о её истории верно?"
    ]
  }
};

const fieldNames = ["inventor", "yearAnswer", "purpose", "type", "fact"];

const questionTemplates = {
  inventor: {
    uz: [
      " {name} tarixida kim hisoblanadi?",
      "{name} bilan bog‘liq asosiy ixtirochi kim?",
      "{name} ixtirosi bilan kim mashhur?",
      "{name} tarixida qaysi inson muhim o‘rin tutadi?"
    ],
    ru: [
      "Кто считается важной фигурой в истории устройства «{name}»?",
      "Какой изобретатель связан с устройством «{name}»?",
      "Кто известен благодаря изобретению «{name}»?",
      "Какой человек сыграл важную роль в истории «{name}»?"
    ]
  },
  yearAnswer: {
    uz: [
      "{name} tarixidagi muhim yil qaysi?",
      "{name} bilan bog‘liq sana qaysi?",
      "{name} haqidagi tarixiy sana qaysi?",
      "Ushbu texnikaning tarixida qaysi yil ko‘rsatiladi?"
    ],
    ru: [
      "Какой год важен в истории устройства «{name}»?",
      "Какая дата связана с устройством «{name}»?",
      "Какой исторический год указан для «{name}»?",
      "Какой год отмечен в истории этой техники?"
    ]
  },
  purpose: {
    uz: [
      "{name} asosan nima uchun ishlatiladi?",
      "{name} qanday vazifani bajaradi?",
      "{name} insonlarga qanday yordam beradi?",
      "Ushbu qurilmaning asosiy maqsadi nima?"
    ],
    ru: [
      "Для чего в основном используется устройство «{name}»?",
      "Какую задачу выполняет «{name}»?",
      "Чем «{name}» помогает людям?",
      "Какова главная цель этого устройства?"
    ]
  },
  type: {
    uz: [
      "{name} qaysi turdagi texnikaga kiradi?",
      "{name} qanday qurilma hisoblanadi?",
      "Bu texnika qaysi guruhga mansub?",
      "{name} ning texnik turi qanday?"
    ],
    ru: [
      "К какому виду техники относится «{name}»?",
      "Каким устройством является «{name}»?",
      "К какой группе относится эта техника?",
      "Какой тип техники представляет «{name}»?"
    ]
  },
  fact: {
    uz: [
      "{name} tarixi haqida qaysi fikr to‘g‘ri?",
      "{name} haqida to‘g‘ri ma’lumotni toping.",
      "Ushbu texnika tarixiga oid to‘g‘ri javob qaysi?",
      "{name} haqidagi tarixiy ma’lumotni belgilang."
    ],
    ru: [
      "Какое утверждение об истории устройства «{name}» верно?",
      "Выберите верную информацию об устройстве «{name}».",
      "Какой ответ верен об истории этой техники?",
      "Отметьте правильный исторический факт о «{name}»."
    ]
  }
};

let currentLanguage = "uz";
let currentTopic = null;
let questions = [];
let questionIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let timeLeft = 20;
let timerInterval = null;
let answered = false;
let nextTimeout = null;

const $ = id => document.getElementById(id);

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  $(screenId).classList.add("active");
}

function getRecord(topicId) {
  return Number(localStorage.getItem("record_" + topicId) || 0);
}

function updateStaticText() {
  const t = text[currentLanguage];

  $("welcomeText").textContent = t.welcome;
  $("exploreBtn").textContent = t.explore;
  $("topicsTitle").textContent = t.topics;
  $("topicsSubtitle").textContent = t.subtitle;
  $("inventorLabel").textContent = t.inventor;
  $("yearLabel").textContent = t.year;
  $("startTopicBtn").textContent = t.start;
  $("infoBack").textContent = t.back;
  $("timeLabel").textContent = t.time;
  $("scoreLabel").textContent = t.score;
  $("recordLabel").textContent = t.record;
  $("quitQuiz").textContent = t.quit;
  $("resultEyebrow").textContent = t.finished;
  $("correctLabel").textContent = t.right;
  $("wrongLabel").textContent = t.wrongCount;
  $("percentLabel").textContent = t.percent;
  $("retryBtn").textContent = t.retry;
  $("resultHomeBtn").textContent = t.home;

  if (currentTopic) {
    $("quizTopicName").textContent = currentTopic.name[currentLanguage];
  }
}

function renderTopics() {
  const grid = $("topicGrid");
  grid.innerHTML = "";

  topics.forEach(topic => {
    const card = document.createElement("button");
    card.className = "topic-card";
    card.innerHTML = `
      <div class="topic-emoji">${topic.icon}</div>
      <div>
        <h3>${topic.name[currentLanguage]}</h3>
        <p>${text[currentLanguage].questions}</p>
      </div>
      <span class="topic-arrow">→</span>
    `;
    card.addEventListener("click", () => openTopic(topic));
    grid.appendChild(card);
  });
}

function openTopic(topic) {
  currentTopic = topic;
  $("infoImage").textContent = topic.icon;
  $("infoTitle").textContent = topic.name[currentLanguage];
  $("infoInventor").textContent = topic.inventor[currentLanguage];
  $("infoYear").textContent = topic.year;
  $("infoDescription").textContent =
    topic.history[currentLanguage] + " " + topic.fact[currentLanguage];

  showScreen("infoScreen");
}

function makeQuestions(topic) {
  const result = [];

  fieldNames.forEach(field => {
    for (let i = 0; i < 4; i++) {
      const questionName = topic.name[currentLanguage];
      const template = questionTemplates[field][currentLanguage][i];
      const questionText = template.replaceAll("{name}", questionName);

      const answer = field === "yearAnswer"
        ? topic.yearAnswer
        : topic[field][currentLanguage];

      const distractors = topics
        .filter(item => item.id !== topic.id)
        .map(item => field === "yearAnswer"
          ? item.yearAnswer
          : item[field][currentLanguage]);

      result.push({
        question: questionText,
        answer,
        options: shuffle([answer, ...shuffle(distractors).slice(0, 3)])
      });
    }
  });

  return shuffle(result);
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz() {
  clearInterval(timerInterval);
  clearTimeout(nextTimeout);

  questions = makeQuestions(currentTopic);
  questionIndex = 0;
  score = 0;
  correctAnswers = 0;
  wrongAnswers = 0;

  $("score").textContent = score;
  $("record").textContent = getRecord(currentTopic.id);
  showScreen("quizScreen");
  renderQuestion();
}

function renderQuestion() {
  if (questionIndex >= questions.length) {
    finishQuiz();
    return;
  }

  answered = false;
  timeLeft = 20;

  const t = text[currentLanguage];
  const q = questions[questionIndex];

  $("quizTopicName").textContent = currentTopic.name[currentLanguage];
  $("questionCounter").textContent = `${questionIndex + 1} / ${questions.length}`;
  $("questionNumber").textContent =
    `${t.question} ${String(questionIndex + 1).padStart(2, "0")}`;
  $("questionText").textContent = q.question;
  $("timer").textContent = timeLeft;
  $("score").textContent = score;
  $("record").textContent = getRecord(currentTopic.id);
  $("progressBar").style.width =
    `${(questionIndex / questions.length) * 100}%`;
  $("feedback").textContent = "";
  $("feedback").className = "feedback";

  const answers = $("answers");
  answers.innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = `${["A", "B", "C", "D"][index]}. ${option}`;
    button.addEventListener("click", () => chooseAnswer(option, button));
    answers.appendChild(button);
  });

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    $("timer").textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timeExpired();
    }
  }, 1000);
}

function chooseAnswer(selected, button) {
  if (answered) return;

  answered = true;
  clearInterval(timerInterval);

  const q = questions[questionIndex];
  const buttons = [...document.querySelectorAll(".answer-btn")];
  buttons.forEach(btn => btn.disabled = true);

  if (selected === q.answer) {
    score++;
    correctAnswers++;
    button.classList.add("correct");
    $("feedback").textContent = text[currentLanguage].correct;
    $("feedback").className = "feedback good";
  } else {
    wrongAnswers++;
    button.classList.add("wrong");
    const correctButton = buttons.find(btn =>
      btn.textContent.slice(3) === q.answer
    );
    if (correctButton) correctButton.classList.add("correct");
    $("feedback").textContent =
      `${text[currentLanguage].wrong} ${q.answer}`;
    $("feedback").className = "feedback bad";
  }

  $("score").textContent = score;
  updateRecord();

  nextTimeout = setTimeout(() => {
    questionIndex++;
    renderQuestion();
  }, 1200);
}

function timeExpired() {
  if (answered) return;

  answered = true;
  wrongAnswers++;

  const q = questions[questionIndex];
  const buttons = [...document.querySelectorAll(".answer-btn")];
  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent.slice(3) === q.answer) {
      btn.classList.add("correct");
    }
  });

  $("feedback").textContent =
    `${text[currentLanguage].timeout} ${q.answer}`;
  $("feedback").className = "feedback bad";

  nextTimeout = setTimeout(() => {
    questionIndex++;
    renderQuestion();
  }, 1500);
}

function updateRecord() {
  const oldRecord = getRecord(currentTopic.id);

  if (score > oldRecord) {
    localStorage.setItem("record_" + currentTopic.id, score);
  }

  $("record").textContent = getRecord(currentTopic.id);
}

function finishQuiz() {
  clearInterval(timerInterval);
  clearTimeout(nextTimeout);

  updateRecord();

  const t = text[currentLanguage];
  const percentage = Math.round((correctAnswers / questions.length) * 100);

  $("finalScore").textContent = score;
  $("correctCount").textContent = correctAnswers;
  $("wrongCount").textContent = wrongAnswers;
  $("percent").textContent = percentage + "%";

  $("resultTitle").textContent = percentage >= 80
    ? t.excellent
    : percentage >= 50 ? t.good : t.keep;

  $("resultMessage").textContent =
    currentTopic.name[currentLanguage] + " — " + percentage + "%";

  $("resultIcon").textContent =
    percentage >= 80 ? "🏆" : percentage >= 50 ? "⭐" : "📚";

  $("progressBar").style.width = "100%";
  showScreen("resultScreen");
}

function quitQuiz() {
  clearInterval(timerInterval);
  clearTimeout(nextTimeout);
  renderTopics();
  showScreen("topicsScreen");
}

$("exploreBtn").addEventListener("click", () => {
  renderTopics();
  showScreen("topicsScreen");
});

$("topicsBack").addEventListener("click", () => showScreen("homeScreen"));
$("infoBack").addEventListener("click", () => {
  renderTopics();
  showScreen("topicsScreen");
});
$("startTopicBtn").addEventListener("click", startQuiz);
$("quitQuiz").addEventListener("click", quitQuiz);
$("retryBtn").addEventListener("click", startQuiz);
$("resultHomeBtn").addEventListener("click", () => {
  clearInterval(timerInterval);
  clearTimeout(nextTimeout);
  showScreen("homeScreen");
});

$("language").addEventListener("change", event => {
  currentLanguage = event.target.value;
  updateStaticText();
  renderTopics();

  const active = document.querySelector(".screen.active");

  if (active.id === "infoScreen" && currentTopic) {
    openTopic(currentTopic);
  }

  if (active.id === "quizScreen" && currentTopic) {
    const remaining = timeLeft;
    renderQuestion();
    timeLeft = remaining;
    $("timer").textContent = remaining;
  }

  if (active.id === "resultScreen") {
    $("resultEyebrow").textContent = text[currentLanguage].finished;
    $("retryBtn").textContent = text[currentLanguage].retry;
    $("resultHomeBtn").textContent = text[currentLanguage].home;
    $("correctLabel").textContent = text[currentLanguage].right;
    $("wrongLabel").textContent = text[currentLanguage].wrongCount;
    $("percentLabel").textContent = text[currentLanguage].percent;
  }
});

updateStaticText();
renderTopics();
