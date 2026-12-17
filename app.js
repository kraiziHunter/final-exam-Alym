(function () {
  "use strict";

  // =========================================================
  // Firebase Configuration (public Web SDK config only, no secrets)
  // =========================================================
  var firebaseConfig = {
    apiKey: "AIzaSyBsK5nyrR5E6K670YqH5tXnXWTLbov-1jY",
    authDomain: "alym-recursion-lab-2026.firebaseapp.com",
    projectId: "alym-recursion-lab-2026",
    storageBucket: "alym-recursion-lab-2026.firebasestorage.app",
    messagingSenderId: "969398695476",
    appId: "1:969398695476:web:f2171d408e311b9822fc61"
  };

  var TRANSLATIONS = {
    en: {
      langLabel: "Language",
      title: "Recursion Lab",
      subtitle: "Binary form & palindrome — pure recursion, zero loops",
      navTests: "Self-Tests (5)",
      runnerHeading: "Run Recursive Function",
      chooseFn: "Choose function",
      optBinary: "Binary form (decimal integer → binary)",
      optPalindrome: "Palindrome check (word / phrase / number)",
      labelBinary: "Enter a non-negative integer",
      placeholderBinary: "e.g., 42 or 1048575",
      hintBinary: "Tip: Try 42 then 84 in Binary form to see the memoized closure cache reuse subproblems.",
      labelPalindrome: "Enter a word, phrase, or number",
      placeholderPalindrome: "e.g., racecar or A man a plan a canal Panama",
      hintPalindrome: "Tip: Enter 26+ characters to see the 50-line trace limit and the More button.",
      runBtn: "Run & Save",
      clearCacheBtn: "Reset Memo Cache",
      resultsHeading: "Result & Comparison",
      resultsEmpty: "Run a function to see the result, plain vs. memoized comparison, and call trace.",
      outputLabel: "Output",
      plainTitle: "Plain Recursion",
      memoTitle: "Memoized (Closure Cache)",
      callsLabel: "Calls:",
      timeLabel: "Time:",
      hitsLabel: "Cache hits:",
      traceTitle: "Call Trace",
      linesWord: "lines",
      moreBtn: "More (+{next} of {rem} remaining)",
      historyHeading: "Run History (Database)",
      refreshBtn: "Refresh",
      historyLoading: "Loading saved runs from Firebase Firestore...",
      historyEmpty: "No saved runs yet. Run a function to save it to the database.",
      historyNotConfigured: "Database not connected yet. Configure Firebase in app.js.",
      colFn: "Function",
      colInput: "Input",
      colResult: "Result",
      colPlain: "Plain Calls",
      colMemo: "Memo Calls",
      colTime: "Time (ms)",
      runningStatus: "Running recursive functions...",
      savedStatus: "Run completed and saved to Firebase Firestore!",
      completedLocalStatus: "Run completed! (Firebase not configured yet.)",
      cacheCleared: "Memoization closure cache cleared."
    },
    ru: {
      langLabel: "Язык",
      title: "Лаборатория рекурсии",
      subtitle: "Двоичная форма и палиндром — чистая рекурсия без циклов",
      navTests: "Автотесты (5)",
      runnerHeading: "Запуск рекурсивной функции",
      chooseFn: "Выберите функцию",
      optBinary: "Двоичная форма (целое число → двоичное)",
      optPalindrome: "Проверка палиндрома (слово / фраза / число)",
      labelBinary: "Введите неотрицательное целое число",
      placeholderBinary: "например, 42 или 1048575",
      hintBinary: "Совет: попробуйте 42, а затем 84, чтобы увидеть работу кэша мемоизации на замыкании.",
      labelPalindrome: "Введите слово, фразу или число",
      placeholderPalindrome: "например, racecar или А роза упала на лапу Азора",
      hintPalindrome: "Совет: введите 26+ символов, чтобы увидеть лимит в 50 строк и кнопку «Ещё».",
      runBtn: "Запустить и сохранить",
      clearCacheBtn: "Сбросить кэш",
      resultsHeading: "Результат и сравнение",
      resultsEmpty: "Запустите функцию, чтобы увидеть результат, сравнение обычной и мемоизированной рекурсии и трассировку.",
      outputLabel: "Результат",
      plainTitle: "Обычная рекурсия",
      memoTitle: "Мемоизация (кэш-замыкание)",
      callsLabel: "Вызовы:",
      timeLabel: "Время:",
      hitsLabel: "Попадания в кэш:",
      traceTitle: "Трассировка вызовов",
      linesWord: "строк",
      moreBtn: "Ещё (+{next} из {rem} осталось)",
      historyHeading: "История запусков (База данных)",
      refreshBtn: "Обновить",
      historyLoading: "Загрузка сохранённых запусков из Firebase Firestore...",
      historyEmpty: "Пока нет сохранённых запусков. Запустите функцию, чтобы сохранить её в базу.",
      historyNotConfigured: "База данных ещё не настроена. Укажите конфиг Firebase в app.js.",
      colFn: "Функция",
      colInput: "Ввод",
      colResult: "Результат",
      colPlain: "Обычн. вызовы",
      colMemo: "Мемо вызовы",
      colTime: "Время (мс)",
      runningStatus: "Выполняются рекурсивные функции...",
      savedStatus: "Готово! Запуск сохранён в Firebase Firestore.",
      completedLocalStatus: "Готово! (Firebase пока не настроен.)",
      cacheCleared: "Кэш мемоизации очищен."
    },
    ky: {
      langLabel: "Тил",
      title: "Рекурсия лабораториясы",
      subtitle: "Экилик форма жана палиндром — циклсиз таза рекурсия",
      navTests: "Автотесттер (5)",
      runnerHeading: "Рекурсиялык функцияны иштетүү",
      chooseFn: "Функцияны тандаңыз",
      optBinary: "Экилик форма (бүтүн сан → экилик)",
      optPalindrome: "Палиндром текшерүү (сөз / сүйлөм / сан)",
      labelBinary: "Терс эмес бүтүн сан киргизиңиз",
      placeholderBinary: "мисалы, 42 же 1048575",
      hintBinary: "Кеңеш: Кэштин иштешин көрүү үчүн адегенде 42, анан 84 санын текшерип көрүңүз.",
      labelPalindrome: "Сөз, сүйлөм же сан киргизиңиз",
      placeholderPalindrome: "мисалы, racecar же апа",
      hintPalindrome: "Кеңеш: 50 саптык чекти жана «Дагы» баскычын көрүү үчүн 26+ белги киргизиңиз.",
      runBtn: "Иштетүү жана сактоо",
      clearCacheBtn: "Кэшти тазалоо",
      resultsHeading: "Натыйжа жана салыштыруу",
      resultsEmpty: "Натыйжаны, кадимки жана мемоизацияланган рекурсияны жана трассировканы көрүү үчүн функцияны иштетиңиз.",
      outputLabel: "Натыйжа",
      plainTitle: "Кадимки рекурсия",
      memoTitle: "Мемоизация (жабык кэш)",
      callsLabel: "Чакыруулар:",
      timeLabel: "Убакыт:",
      hitsLabel: "Кэштен табылды:",
      traceTitle: "Чакыруу трассировкасы",
      linesWord: "сап",
      moreBtn: "Дагы (+{next} / калды {rem})",
      historyHeading: "Иштетүү таржымалы (Маалымат базасы)",
      refreshBtn: "Жаңылоо",
      historyLoading: "Firebase Firestore'дон жүктөлүүдө...",
      historyEmpty: "Азырынча сакталган жазуулар жок. Базага сактоо үчүн функцияны иштетиңиз.",
      historyNotConfigured: "Маалымат базасы туташтырылган эмес. app.js файлына Firebase конфигин кошуңуз.",
      colFn: "Функция",
      colInput: "Киргизүү",
      colResult: "Натыйжа",
      colPlain: "Кадимки",
      colMemo: "Мемо",
      colTime: "Убакыт (мс)",
      runningStatus: "Рекурсиялык функциялар иштеп жатат...",
      savedStatus: "Даяр! Натыйжа Firebase Firestore'го сакталды.",
      completedLocalStatus: "Даяр! (Firebase азырынча туташтырылган эмес.)",
      cacheCleared: "Мемоизация кэши тазаланды."
    }
  };

  var currentLang = localStorage.getItem("recursion_lab_lang") || "ru";
  if (!TRANSLATIONS[currentLang]) currentLang = "ru";

  var engine = RecursionLab.createLabEngine();
  var currentTrace = [];
  var visibleTraceCount = RecursionLab.DEFAULT_TRACE_PAGE_SIZE;
  var db = null;

  // Initialize Firebase if configured
  if (
    typeof firebase !== "undefined" &&
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== "YOUR_API_KEY" &&
    firebaseConfig.projectId !== "YOUR_PROJECT_ID"
  ) {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    db = firebase.firestore();
  }

  // DOM elements
  var langSelect = document.getElementById("lang-select");
  var form = document.getElementById("lab-form");
  var fnSelect = document.getElementById("function-select");
  var inputLabel = document.getElementById("input-label");
  var inputEl = document.getElementById("input-value");
  var inputHint = document.getElementById("input-hint");
  var runBtn = document.getElementById("run-btn");
  var clearCacheBtn = document.getElementById("clear-cache-btn");
  var statusBanner = document.getElementById("status-banner");

  var resultsEmpty = document.getElementById("results-empty");
  var resultsContent = document.getElementById("results-content");
  var resultValueEl = document.getElementById("result-value");
  var plainCallsEl = document.getElementById("plain-calls");
  var plainTimeEl = document.getElementById("plain-time");
  var memoCallsEl = document.getElementById("memo-calls");
  var memoTimeEl = document.getElementById("memo-time");
  var memoHitsEl = document.getElementById("memo-hits");
  var traceCountEl = document.getElementById("trace-count");
  var traceOutputEl = document.getElementById("trace-output");
  var moreTraceBtn = document.getElementById("more-trace-btn");

  var refreshHistoryBtn = document.getElementById("refresh-history-btn");
  var historyStatus = document.getElementById("history-status");
  var historyLoading = document.getElementById("history-loading");
  var historyEmpty = document.getElementById("history-empty");
  var historyTableWrap = document.getElementById("history-table-wrap");
  var historyBody = document.getElementById("history-body");

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    updateInputUI();
    if (currentTrace.length > 0) {
      renderTrace();
    }
  }

  function showBanner(el, type, message) {
    el.className = "status-banner status-" + type;
    el.textContent = message;
    el.classList.remove("hidden");
  }

  function hideBanner(el) {
    el.classList.add("hidden");
  }

  function updateInputUI() {
    if (fnSelect.value === "binary") {
      inputLabel.textContent = t("labelBinary");
      inputEl.placeholder = t("placeholderBinary");
      inputHint.textContent = t("hintBinary");
    } else {
      inputLabel.textContent = t("labelPalindrome");
      inputEl.placeholder = t("placeholderPalindrome");
      inputHint.textContent = t("hintPalindrome");
    }
  }

  function renderTrace() {
    var sliced = RecursionLab.sliceTrace(currentTrace, visibleTraceCount);
    traceCountEl.textContent = sliced.total + " " + t("linesWord");
    traceOutputEl.textContent = sliced.visible.join("\n");

    if (sliced.hasMore) {
      var nextChunk = Math.min(50, sliced.remaining);
      moreTraceBtn.textContent = t("moreBtn")
        .replace("{next}", String(nextChunk))
        .replace("{rem}", String(sliced.remaining));
      moreTraceBtn.classList.remove("hidden");
    } else {
      moreTraceBtn.classList.add("hidden");
    }
  }

  function renderRunResult(res) {
    resultsEmpty.classList.add("hidden");
    resultsContent.classList.remove("hidden");

    resultValueEl.textContent = res.resultDisplay;
    plainCallsEl.textContent = String(res.plain.calls);
    plainTimeEl.textContent = res.plain.timeMs + " ms";
    memoCallsEl.textContent = String(res.memoized.calls);
    memoTimeEl.textContent = res.memoized.timeMs + " ms";
    memoHitsEl.textContent = String(res.memoized.cacheHits);

    currentTrace = res.plain.trace;
    visibleTraceCount = RecursionLab.DEFAULT_TRACE_PAGE_SIZE;
    renderTrace();
  }

  function withTimeout(promise, ms, timeoutMessage) {
    return Promise.race([
      promise,
      new Promise(function (_, reject) {
        setTimeout(function () {
          reject(new Error(timeoutMessage));
        }, ms);
      })
    ]);
  }

  async function saveRunToFirebase(res) {
    if (!db) {
      showBanner(statusBanner, "success", t("completedLocalStatus"));
      return false;
    }

    await withTimeout(
      db.collection("runs").add({
        fn_name: res.fnName,
        input_value: res.inputDisplay,
        result_value: res.resultDisplay,
        plain_calls: res.plain.calls,
        memo_calls: res.memoized.calls,
        plain_time_ms: res.plain.timeMs,
        memo_time_ms: res.memoized.timeMs,
        created_at: firebase.firestore.FieldValue.serverTimestamp()
      }),
      5000,
      "Firestore timeout: enable Cloud Firestore Database in Firebase Console to save history."
    );
    return true;
  }

  async function loadHistory() {
    if (!db) {
      historyLoading.classList.add("hidden");
      historyTableWrap.classList.add("hidden");
      historyEmpty.classList.remove("hidden");
      historyEmpty.textContent = t("historyNotConfigured");
      return;
    }

    hideBanner(historyStatus);
    historyLoading.classList.remove("hidden");
    historyEmpty.classList.add("hidden");
    historyTableWrap.classList.add("hidden");

    try {
      var snap = await withTimeout(
        db
          .collection("runs")
          .orderBy("created_at", "desc")
          .limit(20)
          .get(),
        5000,
        "Firestore is not enabled yet. Create the Firestore database in Firebase Console."
      );

      historyLoading.classList.add("hidden");

      if (snap.empty) {
        historyEmpty.textContent = t("historyEmpty");
        historyEmpty.classList.remove("hidden");
        return;
      }

      historyBody.innerHTML = "";
      snap.forEach(function (doc) {
        var row = doc.data();
        var tr = document.createElement("tr");
        tr.innerHTML =
          "<td>" + escapeHtml(row.fn_name) + "</td>" +
          "<td>" + escapeHtml(row.input_value) + "</td>" +
          "<td>" + escapeHtml(row.result_value) + "</td>" +
          "<td>" + escapeHtml(String(row.plain_calls)) + "</td>" +
          "<td>" + escapeHtml(String(row.memo_calls)) + "</td>" +
          "<td>" + escapeHtml(String(row.plain_time_ms)) + " / " + escapeHtml(String(row.memo_time_ms)) + "</td>";
        historyBody.appendChild(tr);
      });

      historyTableWrap.classList.remove("hidden");
    } catch (err) {
      historyLoading.classList.add("hidden");
      showBanner(historyStatus, "error", err.message);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  langSelect.value = currentLang;
  langSelect.addEventListener("change", function () {
    currentLang = langSelect.value;
    localStorage.setItem("recursion_lab_lang", currentLang);
    applyTranslations();
  });

  fnSelect.addEventListener("change", updateInputUI);

  moreTraceBtn.addEventListener("click", function () {
    visibleTraceCount += RecursionLab.DEFAULT_TRACE_PAGE_SIZE;
    renderTrace();
  });

  clearCacheBtn.addEventListener("click", function () {
    engine.resetCache();
    showBanner(statusBanner, "success", t("cacheCleared"));
  });

  refreshHistoryBtn.addEventListener("click", loadHistory);

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    showBanner(statusBanner, "loading", t("runningStatus"));
    runBtn.disabled = true;

    try {
      var res = engine.execute(fnSelect.value, inputEl.value);
      if (!res.ok) {
        showBanner(statusBanner, "error", res.error);
        return;
      }

      renderRunResult(res);
      await saveRunToFirebase(res);

      if (db) {
        showBanner(statusBanner, "success", t("savedStatus"));
        await loadHistory();
      }
    } catch (err) {
      showBanner(statusBanner, "error", err.message || "Unexpected error occurred.");
    } finally {
      runBtn.disabled = false;
    }
  });

  applyTranslations();
  loadHistory();
})();
