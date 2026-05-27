/* ==========================================================
   Couple Kingdom Adventure - script.js
   Vanilla JS only. State saved in localStorage.
   ========================================================== */

/* ---------- GAME DATA ---------- */

// 50+ "Know Your Partner" questions
const KNOW_QUESTIONS = [
  "What's your partner's favorite food?",
  "What's your partner's biggest fear?",
  "What's your partner's dream vacation spot?",
  "What's your partner's favorite movie?",
  "What's your partner's go-to comfort snack?",
  "What's your partner's favorite color?",
  "Who was your partner's celebrity crush as a teen?",
  "What's your partner's most-used emoji?",
  "What song reminds your partner of you?",
  "What's your partner's dream job?",
  "What's your partner's biggest pet peeve?",
  "What does your partner order at a coffee shop?",
  "What's your partner's favorite season?",
  "What's the last book or show your partner enjoyed?",
  "What's your partner's morning routine?",
  "What's your partner's love language?",
  "What's the best gift you ever gave your partner?",
  "What's your partner's hidden talent?",
  "Where did you and your partner have your first date?",
  "What's your partner's favorite memory together?",
  "If your partner won the lottery, what would they buy first?",
  "What's your partner's biggest dream?",
  "What's your partner's favorite ice cream flavor?",
  "What animal would your partner be?",
  "What's your partner's go-to karaoke song?",
  "What makes your partner laugh the hardest?",
  "What's your partner's favorite holiday?",
  "What's your partner's biggest accomplishment?",
  "What was your partner like as a kid?",
  "What's your partner's favorite app on their phone?",
  "What would your partner cook for a special dinner?",
  "What's your partner's favorite way to relax?",
  "Who is your partner's best friend?",
  "What's your partner's biggest regret?",
  "What's your partner's favorite drink?",
  "What's the weirdest food combo your partner likes?",
  "What's your partner's pet name for you?",
  "Where would your partner most want to live?",
  "What's your partner's favorite type of weather?",
  "What's your partner's most embarrassing moment?",
  "What's your partner's biggest goal this year?",
  "What show could your partner rewatch forever?",
  "What's your partner's favorite breakfast?",
  "How does your partner take their coffee or tea?",
  "What's your partner's favorite scent?",
  "What was your partner's first job?",
  "What's the silliest thing your partner believes?",
  "What does your partner do when stressed?",
  "What's your partner's favorite thing about you?",
  "What's a small thing that always makes your partner smile?",
  "What's your partner's go-to comfort movie?",
  "What does your partner want for their next birthday?",
];

// Truth or Dare cards
const TRUTH_DARE_CARDS = [
  // Cute
  { type: "Truth", text: "What's the cutest thing your partner does?", cat: "cute" },
  { type: "Dare",  text: "Give your partner 5 tiny compliments in a row.", cat: "cute" },
  { type: "Truth", text: "What was your first thought when you met them?", cat: "cute" },
  { type: "Dare",  text: "Hold hands and smile at each other for 30 seconds.", cat: "cute" },
  { type: "Truth", text: "What's your favorite nickname for them?", cat: "cute" },
  { type: "Dare",  text: "Draw a tiny heart on your partner's hand.", cat: "cute" },
  { type: "Truth", text: "When did you realize you really liked them?", cat: "cute" },
  { type: "Dare",  text: "Whisper something sweet in their ear.", cat: "cute" },

  // Funny
  { type: "Truth", text: "What's the most embarrassing thing you've done together?", cat: "funny" },
  { type: "Dare",  text: "Do your best impression of your partner.", cat: "funny" },
  { type: "Truth", text: "What's the weirdest dream you've had about them?", cat: "funny" },
  { type: "Dare",  text: "Talk in an accent for the next 2 minutes.", cat: "funny" },
  { type: "Truth", text: "What's a silly habit of theirs you secretly love?", cat: "funny" },
  { type: "Dare",  text: "Sing the chorus of 'your song' out loud.", cat: "funny" },
  { type: "Truth", text: "What's the funniest fight you've ever had?", cat: "funny" },
  { type: "Dare",  text: "Make a silly face and hold it for 10 seconds.", cat: "funny" },
  { type: "Truth", text: "What's the most awkward gift you've given each other?", cat: "funny" },
  { type: "Dare",  text: "Switch phones for 30 seconds (no peeking!).", cat: "funny" },

  // Romantic
  { type: "Truth", text: "What's your favorite memory of us?", cat: "romantic" },
  { type: "Dare",  text: "Slow dance together for one song.", cat: "romantic" },
  { type: "Truth", text: "When did you fall in love with me?", cat: "romantic" },
  { type: "Dare",  text: "Write a sweet note and give it to your partner.", cat: "romantic" },
  { type: "Truth", text: "What's the most romantic thing I've ever done for you?", cat: "romantic" },
  { type: "Dare",  text: "Kiss your partner on the forehead.", cat: "romantic" },
  { type: "Truth", text: "Describe your perfect date with me.", cat: "romantic" },
  { type: "Dare",  text: "Look into your partner's eyes for 60 seconds without speaking.", cat: "romantic" },
  { type: "Truth", text: "What's a future we share that you dream about?", cat: "romantic" },
  { type: "Dare",  text: "Tell your partner 3 things you love about them.", cat: "romantic" },

  // Deep
  { type: "Truth", text: "What's a fear you have about our future?", cat: "deep" },
  { type: "Dare",  text: "Share one vulnerable thing you haven't told them yet.", cat: "deep" },
  { type: "Truth", text: "What's something you want to grow in our relationship?", cat: "deep" },
  { type: "Dare",  text: "Tell them one thing you're deeply grateful for.", cat: "deep" },
  { type: "Truth", text: "What life moment shaped you the most?", cat: "deep" },
  { type: "Dare",  text: "Share a dream you've never told anyone.", cat: "deep" },
  { type: "Truth", text: "What does 'home' mean to you?", cat: "deep" },
  { type: "Dare",  text: "Apologize for something small you've never said sorry for.", cat: "deep" },
  { type: "Truth", text: "What's something you want to work on about yourself?", cat: "deep" },
  { type: "Dare",  text: "Share what you appreciate most about this relationship.", cat: "deep" },
];

// Guess My Answer questions (both answer same prompt)
const GUESS_QUESTIONS = [
  "Beach vacation or mountain getaway?",
  "Pizza or sushi for date night?",
  "Movie at home or movie at the cinema?",
  "Morning person or night owl?",
  "Dogs or cats?",
  "Coffee or tea?",
  "Sweet snacks or salty snacks?",
  "Surprise party or quiet dinner?",
  "City life or countryside?",
  "Comedy or thriller?",
  "Summer or winter?",
  "Texting or calling?",
  "Action movie or romance?",
  "Cooking together or ordering takeout?",
  "Reading a book or playing a game?",
  "Roller coaster or carousel?",
  "Hotel stay or camping trip?",
  "Concert or museum?",
  "Spontaneous trip or planned trip?",
  "Brunch or dinner date?",
  "Sneakers or fancy shoes?",
  "Spicy food or mild food?",
  "Picnic or fancy restaurant?",
  "Karaoke or board games?",
  "Hike or bike ride?",
  "Sunrise or sunset?",
];

// Daily challenges
const DAILY_CHALLENGES = [
  { text: "Give your partner one heartfelt compliment today 💖", reward: { coins: 15, xp: 25, hearts: 1 } },
  { text: "Share one favorite memory together 📸",                reward: { coins: 15, xp: 25, hearts: 1 } },
  { text: "Tell one funny story to your partner 😂",              reward: { coins: 15, xp: 25, hearts: 1 } },
  { text: "Ask one deep, meaningful question 🌙",                 reward: { coins: 20, xp: 30, hearts: 2 } },
  { text: "Send a cute message out of nowhere 💌",                reward: { coins: 10, xp: 20, hearts: 1 } },
  { text: "Plan a tiny surprise for your partner ✨",             reward: { coins: 20, xp: 30, hearts: 2 } },
  { text: "Cook or order something special together 🍝",          reward: { coins: 15, xp: 25, hearts: 1 } },
  { text: "Take a 5-minute walk together 🌸",                     reward: { coins: 10, xp: 20, hearts: 1 } },
  { text: "Say one thing you're grateful for about them 🙏",      reward: { coins: 15, xp: 25, hearts: 2 } },
  { text: "Watch one episode or video together 🎬",               reward: { coins: 10, xp: 20, hearts: 1 } },
];

// Kingdom items (unlockable)
const KINGDOM_ITEMS = [
  { id: "house",    name: "Small House",   emoji: "🏠", cost: 50 },
  { id: "garden",   name: "Garden",        emoji: "🌷", cost: 80 },
  { id: "fountain", name: "Fountain",      emoji: "⛲", cost: 120 },
  { id: "statue",   name: "Heart Statue",  emoji: "💗", cost: 150 },
  { id: "tree",     name: "Big Tree",      emoji: "🌳", cost: 90 },
  { id: "pet",      name: "Cute Pet",      emoji: "🐶", cost: 100 },
  { id: "cat",      name: "Kitty",         emoji: "🐱", cost: 100 },
  { id: "castle",   name: "Royal Castle",  emoji: "🏰", cost: 300 },
  { id: "beach",    name: "Beach Area",    emoji: "🏖️", cost: 200 },
  { id: "rainbow",  name: "Rainbow",       emoji: "🌈", cost: 180 },
];

// Shop items
const SHOP_THEMES = [
  { id: "default", name: "Pink Dream",   emoji: "🌸", cost: 0,   className: "" },
  { id: "sunset",  name: "Sunset Glow",  emoji: "🌅", cost: 100, className: "theme-sunset" },
  { id: "ocean",   name: "Ocean Breeze", emoji: "🌊", cost: 150, className: "theme-ocean" },
  { id: "galaxy",  name: "Galaxy Night", emoji: "🌌", cost: 200, className: "theme-galaxy" },
  { id: "meadow",  name: "Spring Meadow",emoji: "🌿", cost: 150, className: "theme-meadow" },
];
const SHOP_OUTFITS = [
  { id: "casual",  name: "Casual",   emoji: "👕", cost: 0 },
  { id: "fancy",   name: "Fancy",    emoji: "👗", cost: 80 },
  { id: "winter",  name: "Winter",   emoji: "🧣", cost: 90 },
  { id: "royal",   name: "Royal",    emoji: "👑", cost: 200 },
  { id: "beach",   name: "Beach",    emoji: "🩴", cost: 70 },
];
const SHOP_DECOR = [
  { id: "flowers",  name: "Flowers",  emoji: "💐", cost: 40 },
  { id: "balloons", name: "Balloons", emoji: "🎈", cost: 50 },
  { id: "candles",  name: "Candles",  emoji: "🕯️", cost: 60 },
  { id: "stars",    name: "Stars",    emoji: "🌟", cost: 70 },
  { id: "lights",   name: "Lights",   emoji: "💡", cost: 80 },
];

// Achievements
const ACHIEVEMENTS = [
  { id: "first_game",     name: "First Game",         emoji: "🎮", desc: "Play your first game",         check: s => s.gamesPlayed >= 1 },
  { id: "ten_hearts",     name: "10 Hearts",          emoji: "💖", desc: "Collect 10 hearts",            check: s => s.hearts >= 10 },
  { id: "hundred_coins",  name: "100 Coins",          emoji: "🪙", desc: "Earn 100 total coins",         check: s => s.totalCoinsEarned >= 100 },
  { id: "first_item",     name: "First Kingdom Item", emoji: "🏠", desc: "Unlock your first building",   check: s => s.kingdom.length >= 1 },
  { id: "five_challenge", name: "5 Challenges",       emoji: "🌟", desc: "Complete 5 daily challenges",  check: s => s.challengesDone >= 5 },
  { id: "perfect_match",  name: "Perfect Match",      emoji: "💞", desc: "Get a perfect match",          check: s => s.perfectMatches >= 1 },
  { id: "level_5",        name: "Level 5",            emoji: "⭐", desc: "Reach relationship level 5",   check: s => s.level >= 5 },
  { id: "streak_3",       name: "3-Day Streak",       emoji: "🔥", desc: "Keep a 3-day streak",          check: s => s.streak >= 3 },
];

/* ---------- STATE MANAGEMENT ---------- */

const STORAGE_KEY = "coupleKingdomSave_v1";

// Default state for a new game
function defaultState() {
  return {
    coupleName: "",
    p1: "",
    p2: "",
    level: 1,
    xp: 0,
    hearts: 0,
    coins: 0,
    totalCoinsEarned: 0,
    streak: 0,
    lastChallengeDate: null, // YYYY-MM-DD of last completed challenge
    lastActiveDate: null,    // YYYY-MM-DD of last app open for streak
    challengesDone: 0,
    todaysChallengeIndex: null,
    todaysChallengeCompleted: false,
    gamesPlayed: 0,
    perfectMatches: 0,
    kingdom: [],             // array of unlocked item ids
    achievements: [],        // unlocked achievement ids
    shop: {
      themes: ["default"],   // owned theme ids
      outfits: ["casual"],   // owned outfit ids
      decorations: [],       // owned decoration ids
      activeTheme: "default",
      activeOutfit: "casual",
    },
    settings: {
      dark: false,
      sound: true,
    },
  };
}

let state = defaultState();

// XP required for current level (grows each level)
function xpForLevel(level) {
  return 100 + (level - 1) * 50;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Failed to save:", e);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    // Merge defaults to handle missing fields from older saves
    state = Object.assign(defaultState(), parsed);
    state.shop = Object.assign(defaultState().shop, parsed.shop || {});
    state.settings = Object.assign(defaultState().settings, parsed.settings || {});
    return true;
  } catch (e) {
    console.warn("Failed to load:", e);
    return false;
  }
}

/* ---------- UTILITIES ---------- */

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function $(id) { return document.getElementById(id); }
function $$(sel) { return document.querySelectorAll(sel); }

// Toast notification
let toastTimer = null;
function showToast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

// Achievement popup (more dramatic)
function showAchievementPopup(ach) {
  $("ach-pop-emoji").textContent = ach.emoji;
  $("ach-pop-name").textContent = ach.name;
  const pop = $("achievement-popup");
  pop.classList.add("show");
  setTimeout(() => pop.classList.remove("show"), 2200);
}

// Switch which screen is visible
function showScreen(id) {
  $$(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- REWARDS ---------- */

function awardRewards({ coins = 0, xp = 0, hearts = 0 }) {
  if (coins > 0) {
    state.coins += coins;
    state.totalCoinsEarned += coins;
  }
  if (hearts > 0) state.hearts += hearts;
  if (xp > 0) {
    state.xp += xp;
    // Handle level up (possibly multiple times)
    while (state.xp >= xpForLevel(state.level)) {
      state.xp -= xpForLevel(state.level);
      state.level += 1;
      showToast(`🎉 Level up! Now level ${state.level}`);
    }
  }
  saveState();
  checkAchievements();
  renderDashboard();
}

/* ---------- ACHIEVEMENTS ---------- */

function checkAchievements() {
  ACHIEVEMENTS.forEach(ach => {
    if (!state.achievements.includes(ach.id) && ach.check(state)) {
      state.achievements.push(ach.id);
      saveState();
      showAchievementPopup(ach);
    }
  });
}

/* ---------- DASHBOARD RENDER ---------- */

function renderDashboard() {
  $("display-couple-name").textContent = state.coupleName || "Couple";
  $("display-p1").textContent = state.p1 || "Player 1";
  $("display-p2").textContent = state.p2 || "Player 2";
  $("stat-level").textContent = state.level;
  $("stat-hearts").textContent = state.hearts;
  $("stat-coins").textContent = state.coins;
  $("stat-streak").textContent = state.streak;

  // XP bar
  const needed = xpForLevel(state.level);
  $("xp-text").textContent = `${state.xp} / ${needed}`;
  const pct = Math.min(100, (state.xp / needed) * 100);
  $("xp-fill").style.width = pct + "%";

  // Coins display on sub-screens
  $("kingdom-coins").textContent = state.coins;
  $("shop-coins").textContent = state.coins;

  renderKingdomPreview();
  renderDailyChallenge();
}

function renderKingdomPreview() {
  const scene = $("kingdom-scene");
  scene.innerHTML = "";
  if (state.kingdom.length === 0) {
    const empty = document.createElement("div");
    empty.className = "kingdom-empty";
    empty.textContent = "Your kingdom is empty — unlock buildings!";
    scene.appendChild(empty);
    return;
  }
  state.kingdom.forEach(itemId => {
    const item = KINGDOM_ITEMS.find(i => i.id === itemId);
    if (!item) return;
    const span = document.createElement("span");
    span.className = "kingdom-item-emoji";
    span.textContent = item.emoji;
    scene.appendChild(span);
  });
  // Mirror to big kingdom screen if it exists
  const big = $("kingdom-scene-big");
  if (big) big.innerHTML = scene.innerHTML;
}

function renderDailyChallenge() {
  // Pick a challenge for today if not already set or if date changed
  const today = todayKey();
  if (state.lastChallengeDate !== today) {
    // New day — assign a new random challenge, reset completion
    state.todaysChallengeIndex = Math.floor(Math.random() * DAILY_CHALLENGES.length);
    state.todaysChallengeCompleted = false;
    state.lastChallengeDate = today;
    saveState();
  }
  const challenge = DAILY_CHALLENGES[state.todaysChallengeIndex];
  $("challenge-text").textContent = challenge.text;
  $("challenge-reward").textContent =
    `+${challenge.reward.xp} XP · +${challenge.reward.coins} 🪙 · +${challenge.reward.hearts} 💖`;
  const btn = $("complete-challenge");
  if (state.todaysChallengeCompleted) {
    btn.textContent = "Completed Today ✓";
    btn.disabled = true;
  } else {
    btn.textContent = "Complete ✓";
    btn.disabled = false;
  }
}

/* ---------- STREAK ---------- */

function updateStreak() {
  const today = todayKey();
  if (state.lastActiveDate === today) return; // already counted today

  if (state.lastActiveDate) {
    // Check if last active was yesterday
    const last = new Date(state.lastActiveDate);
    const now = new Date(today);
    const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      state.streak += 1;
    } else if (diffDays > 1) {
      state.streak = 1; // streak broken, restart
    }
  } else {
    state.streak = 1;
  }
  state.lastActiveDate = today;
  saveState();
}

/* ---------- START SCREEN ---------- */

function initStartScreen() {
  // Show continue button if save exists
  if (localStorage.getItem(STORAGE_KEY)) {
    $("continue-btn").style.display = "block";
  }

  $("start-btn").addEventListener("click", () => {
    const couple = $("couple-name").value.trim();
    const p1 = $("player1-name").value.trim();
    const p2 = $("player2-name").value.trim();
    if (!couple || !p1 || !p2) {
      showToast("Please fill in all names 💞");
      return;
    }
    state = defaultState();
    state.coupleName = couple;
    state.p1 = p1;
    state.p2 = p2;
    saveState();
    updateStreak();
    applySettings();
    renderDashboard();
    showScreen("dashboard");
    showToast(`Welcome, ${couple}! 💕`);
  });

  $("continue-btn").addEventListener("click", () => {
    if (loadState()) {
      updateStreak();
      applySettings();
      renderDashboard();
      showScreen("dashboard");
      showToast(`Welcome back, ${state.coupleName}! 💕`);
    }
  });
}

/* ---------- SETTINGS / THEME ---------- */

function applySettings() {
  // Dark mode
  document.body.classList.toggle("dark", state.settings.dark);
  $("toggle-dark").checked = state.settings.dark;
  $("toggle-sound").checked = state.settings.sound;

  // Active theme — strip old theme classes then add active
  document.body.classList.remove("theme-sunset", "theme-ocean", "theme-galaxy", "theme-meadow");
  const theme = SHOP_THEMES.find(t => t.id === state.shop.activeTheme);
  if (theme && theme.className) document.body.classList.add(theme.className);
}

function initSettings() {
  $("open-settings").addEventListener("click", () => {
    $("edit-couple").value = state.coupleName;
    $("edit-p1").value = state.p1;
    $("edit-p2").value = state.p2;
    showScreen("settings-screen");
  });

  $("toggle-dark").addEventListener("change", e => {
    state.settings.dark = e.target.checked;
    saveState();
    applySettings();
  });

  $("toggle-sound").addEventListener("change", e => {
    state.settings.sound = e.target.checked;
    saveState();
  });

  $("save-names").addEventListener("click", () => {
    const c = $("edit-couple").value.trim();
    const p1 = $("edit-p1").value.trim();
    const p2 = $("edit-p2").value.trim();
    if (!c || !p1 || !p2) {
      showToast("Names can't be empty 💞");
      return;
    }
    state.coupleName = c;
    state.p1 = p1;
    state.p2 = p2;
    saveState();
    renderDashboard();
    showToast("Names updated ✨");
  });

  $("reset-game").addEventListener("click", () => {
    if (confirm("Reset all progress? This cannot be undone.")) {
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      applySettings();
      $("continue-btn").style.display = "none";
      // Clear start form fields
      $("couple-name").value = "";
      $("player1-name").value = "";
      $("player2-name").value = "";
      showScreen("start-screen");
      showToast("Game reset. Start fresh! 🌸");
    }
  });
}

/* ---------- BACK BUTTONS ---------- */

function initBackButtons() {
  $$("[data-back]").forEach(btn => {
    btn.addEventListener("click", () => {
      renderDashboard();
      showScreen("dashboard");
    });
  });
}

/* ---------- DAILY CHALLENGE COMPLETE ---------- */

function initChallenge() {
  $("complete-challenge").addEventListener("click", () => {
    if (state.todaysChallengeCompleted) return;
    const ch = DAILY_CHALLENGES[state.todaysChallengeIndex];
    state.todaysChallengeCompleted = true;
    state.challengesDone += 1;
    saveState();
    awardRewards(ch.reward);
    renderDailyChallenge();
    showToast(`Challenge done! +${ch.reward.coins}🪙 +${ch.reward.xp}XP`);
  });
}

/* ---------- MODE NAVIGATION (dashboard tiles) ---------- */

function initModeButtons() {
  $$(".mode-card").forEach(card => {
    card.addEventListener("click", () => {
      const mode = card.dataset.mode;
      if (mode === "know") startKnowGame();
      else if (mode === "truth") startTruthGame();
      else if (mode === "guess") startGuessGame();
      else if (mode === "shop") openShop();
      else if (mode === "achievements") openAchievements();
    });
  });

  $("open-kingdom").addEventListener("click", openKingdom);
}

/* ---------- KNOW YOUR PARTNER GAME ---------- */

let knowCurrentQuestion = "";
let knowAnswererId = 1;
let knowSecretAnswer = "";

function startKnowGame() {
  $("know-p1-name").textContent = state.p1;
  $("know-p2-name").textContent = state.p2;
  // Reset all step visibility
  $("know-step1").style.display = "block";
  $("know-step2").style.display = "none";
  $("know-step3").style.display = "none";
  $("know-step4").style.display = "none";
  $("know-answer").value = "";
  $("know-guess").value = "";
  showScreen("know-screen");
}

function pickKnowQuestion() {
  knowCurrentQuestion = pickRandom(KNOW_QUESTIONS);
  $("know-question").textContent = knowCurrentQuestion;
  $("know-question2").textContent = knowCurrentQuestion;
}

function initKnowGame() {
  // Step 1: pick who answers
  $$('[data-answerer]').forEach(btn => {
    btn.addEventListener("click", () => {
      knowAnswererId = parseInt(btn.dataset.answerer, 10);
      const answerer = knowAnswererId === 1 ? state.p1 : state.p2;
      const guesser  = knowAnswererId === 1 ? state.p2 : state.p1;
      $("know-answerer-name").textContent = answerer;
      $("know-guesser-name").textContent = guesser;
      pickKnowQuestion();
      $("know-step1").style.display = "none";
      $("know-step2").style.display = "block";
      $("know-answer").value = "";
      $("know-answer").focus();
    });
  });

  // Step 2: submit secret answer
  $("know-submit-answer").addEventListener("click", () => {
    const ans = $("know-answer").value.trim();
    if (!ans) { showToast("Type an answer first 💭"); return; }
    knowSecretAnswer = ans;
    $("know-step2").style.display = "none";
    $("know-step3").style.display = "block";
    $("know-guess").value = "";
    $("know-guess").focus();
  });

  // Step 3: submit guess
  $("know-submit-guess").addEventListener("click", () => {
    const guess = $("know-guess").value.trim();
    if (!guess) { showToast("Type a guess first 💭"); return; }
    $("know-result-answer").textContent = knowSecretAnswer;
    $("know-result-guess").textContent = guess;

    const similarity = similarityScore(guess, knowSecretAnswer);
    showKnowResult(similarity);
    $("know-step3").style.display = "none";
    $("know-step4").style.display = "block";
  });

  // Step 4: next question
  $("know-next").addEventListener("click", () => {
    startKnowGame();
  });
}

// Reward based on similarity
function showKnowResult(similarity) {
  const matchEl = $("know-match-result");
  const rewardsEl = $("know-rewards");
  let rewards, label, cls;

  if (similarity >= 0.7) {
    label = "Perfect Match! 💞";
    cls = "high";
    rewards = { coins: 25, xp: 40, hearts: 3 };
    state.perfectMatches += 1;
  } else if (similarity >= 0.35) {
    label = "Close One! 💕";
    cls = "mid";
    rewards = { coins: 15, xp: 25, hearts: 2 };
  } else {
    label = "Not Quite... Try Again 💭";
    cls = "low";
    rewards = { coins: 5, xp: 15, hearts: 1 };
  }

  matchEl.textContent = label;
  matchEl.className = "match-result " + cls;

  rewardsEl.innerHTML = "";
  rewardsEl.appendChild(makePill(`+${rewards.coins} 🪙`));
  rewardsEl.appendChild(makePill(`+${rewards.xp} ⭐`));
  rewardsEl.appendChild(makePill(`+${rewards.hearts} 💖`));

  state.gamesPlayed += 1;
  awardRewards(rewards);
}

function makePill(text) {
  const p = document.createElement("span");
  p.className = "reward-pill";
  p.textContent = text;
  return p;
}

// Very simple text similarity (word overlap + substring check)
function similarityScore(a, b) {
  if (!a || !b) return 0;
  const norm = s => s.toLowerCase().replace(/[^\w\s]/g, "").trim();
  const A = norm(a), B = norm(b);
  if (A === B) return 1;
  if (A.includes(B) || B.includes(A)) return 0.85;

  const wordsA = A.split(/\s+/).filter(Boolean);
  const wordsB = B.split(/\s+/).filter(Boolean);
  if (wordsA.length === 0 || wordsB.length === 0) return 0;
  const setB = new Set(wordsB);
  let overlap = 0;
  wordsA.forEach(w => { if (setB.has(w) && w.length > 2) overlap += 1; });
  return overlap / Math.max(wordsA.length, wordsB.length);
}

/* ---------- TRUTH OR DARE ---------- */

let currentCategory = "all";
let cardDrawn = false;

function startTruthGame() {
  // Reset
  $("flip-card").classList.remove("flipped");
  cardDrawn = false;
  $("complete-dare").style.display = "none";
  $("draw-card").style.display = "inline-block";
  showScreen("truth-screen");
}

function initTruthGame() {
  // Category buttons
  $$(".cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".cat-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.cat;
    });
  });

  // Draw card
  $("draw-card").addEventListener("click", () => {
    let pool = TRUTH_DARE_CARDS;
    if (currentCategory !== "all") {
      pool = TRUTH_DARE_CARDS.filter(c => c.cat === currentCategory);
    }
    const card = pickRandom(pool);
    $("card-type").textContent = card.type;
    $("card-text").textContent = card.text;
    $("card-cat").textContent = capitalize(card.cat);
    // Flip
    $("flip-card").classList.add("flipped");
    cardDrawn = true;
    $("complete-dare").style.display = "inline-block";
  });

  // Allow tapping card itself to draw/flip back
  $("flip-card").addEventListener("click", () => {
    if (!cardDrawn) {
      $("draw-card").click();
    }
  });

  // Complete
  $("complete-dare").addEventListener("click", () => {
    if (!cardDrawn) return;
    const rewards = { coins: 12, xp: 20, hearts: 1 };
    state.gamesPlayed += 1;
    awardRewards(rewards);
    showToast(`Nice! +${rewards.coins}🪙 +${rewards.xp}XP +${rewards.hearts}💖`);
    // Flip back, ready for next draw
    $("flip-card").classList.remove("flipped");
    setTimeout(() => {
      cardDrawn = false;
      $("complete-dare").style.display = "none";
    }, 400);
  });
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/* ---------- GUESS MY ANSWER ---------- */

let guessP1Answer = "";

function startGuessGame() {
  $("guess-p1-name").textContent = state.p1;
  $("guess-p2-name").textContent = state.p2;
  const q = pickRandom(GUESS_QUESTIONS);
  $("guess-question").textContent = q;
  $("guess-question2").textContent = q;
  $("guess-p1-answer").value = "";
  $("guess-p2-answer").value = "";
  $("guess-step1").style.display = "block";
  $("guess-step2").style.display = "none";
  $("guess-step3").style.display = "none";
  showScreen("guess-screen");
}

function initGuessGame() {
  $("guess-p1-submit").addEventListener("click", () => {
    const ans = $("guess-p1-answer").value.trim();
    if (!ans) { showToast("Type your answer 💭"); return; }
    guessP1Answer = ans;
    $("guess-step1").style.display = "none";
    $("guess-step2").style.display = "block";
    $("guess-p2-answer").focus();
  });

  $("guess-p2-submit").addEventListener("click", () => {
    const ans2 = $("guess-p2-answer").value.trim();
    if (!ans2) { showToast("Type your answer 💭"); return; }

    $("guess-r1-label").textContent = state.p1 + ":";
    $("guess-r2-label").textContent = state.p2 + ":";
    $("guess-r1").textContent = guessP1Answer;
    $("guess-r2").textContent = ans2;

    const similarity = similarityScore(guessP1Answer, ans2);
    const matchEl = $("guess-match");
    const rewardsEl = $("guess-rewards");

    let rewards, label, cls;
    if (similarity >= 0.7) {
      label = "Perfect Match! 💞";
      cls = "high";
      rewards = { coins: 25, xp: 40, hearts: 3 };
      state.perfectMatches += 1;
    } else if (similarity >= 0.35) {
      label = "Pretty Close! 💕";
      cls = "mid";
      rewards = { coins: 15, xp: 25, hearts: 2 };
    } else {
      label = "Opposites Attract! 💭";
      cls = "low";
      rewards = { coins: 8, xp: 15, hearts: 1 };
    }
    matchEl.textContent = label;
    matchEl.className = "match-result " + cls;

    rewardsEl.innerHTML = "";
    rewardsEl.appendChild(makePill(`+${rewards.coins} 🪙`));
    rewardsEl.appendChild(makePill(`+${rewards.xp} ⭐`));
    rewardsEl.appendChild(makePill(`+${rewards.hearts} 💖`));

    state.gamesPlayed += 1;
    awardRewards(rewards);

    $("guess-step2").style.display = "none";
    $("guess-step3").style.display = "block";
  });

  $("guess-next").addEventListener("click", () => {
    startGuessGame();
  });
}

/* ---------- KINGDOM BUILDER ---------- */

function openKingdom() {
  renderKingdomItems();
  renderKingdomPreview();
  showScreen("kingdom-screen");
}

function renderKingdomItems() {
  const grid = $("kingdom-items");
  grid.innerHTML = "";
  KINGDOM_ITEMS.forEach(item => {
    const owned = state.kingdom.includes(item.id);
    const card = document.createElement("div");
    card.className = "item-card" + (owned ? " owned" : "");
    card.innerHTML = `
      <div class="item-emoji">${item.emoji}</div>
      <div class="item-name">${item.name}</div>
      <div class="item-cost">${owned ? "Unlocked" : "🪙 " + item.cost}</div>
    `;
    if (owned) {
      const tag = document.createElement("span");
      tag.className = "owned-tag";
      tag.textContent = "Owned ✓";
      card.appendChild(tag);
    } else {
      const btn = document.createElement("button");
      btn.className = "btn btn-primary small";
      btn.textContent = "Unlock";
      btn.addEventListener("click", () => buyKingdomItem(item));
      card.appendChild(btn);
    }
    grid.appendChild(card);
  });
}

function buyKingdomItem(item) {
  if (state.coins < item.cost) {
    showToast("Not enough coins 🪙");
    return;
  }
  state.coins -= item.cost;
  state.kingdom.push(item.id);
  saveState();
  checkAchievements();
  renderDashboard();
  renderKingdomItems();
  showToast(`${item.emoji} ${item.name} unlocked!`);
}

/* ---------- SHOP ---------- */

function openShop() {
  renderShop();
  showScreen("shop-screen");
}

function renderShop() {
  renderShopSection($("shop-themes"), SHOP_THEMES, "themes", true);
  renderShopSection($("shop-outfits"), SHOP_OUTFITS, "outfits", true);
  renderShopSection($("shop-decorations"), SHOP_DECOR, "decorations", false);
}

function renderShopSection(grid, items, kind, isEquippable) {
  grid.innerHTML = "";
  items.forEach(item => {
    const owned = state.shop[kind].includes(item.id);
    const equipped = isEquippable && (
      (kind === "themes" && state.shop.activeTheme === item.id) ||
      (kind === "outfits" && state.shop.activeOutfit === item.id)
    );

    const card = document.createElement("div");
    card.className = "item-card" + (owned ? " owned" : "");
    card.innerHTML = `
      <div class="item-emoji">${item.emoji}</div>
      <div class="item-name">${item.name}</div>
      <div class="item-cost">${owned ? (isEquippable ? "" : "Owned") : "🪙 " + item.cost}</div>
    `;

    if (equipped) {
      const tag = document.createElement("span");
      tag.className = "equipped-tag";
      tag.textContent = "Equipped";
      card.appendChild(tag);
    } else if (owned && isEquippable) {
      const btn = document.createElement("button");
      btn.className = "btn btn-secondary small";
      btn.textContent = "Equip";
      btn.addEventListener("click", () => equipShopItem(kind, item));
      card.appendChild(btn);
    } else if (owned) {
      const tag = document.createElement("span");
      tag.className = "owned-tag";
      tag.textContent = "Owned ✓";
      card.appendChild(tag);
    } else {
      const btn = document.createElement("button");
      btn.className = "btn btn-primary small";
      btn.textContent = "Buy";
      btn.addEventListener("click", () => buyShopItem(kind, item));
      card.appendChild(btn);
    }
    grid.appendChild(card);
  });
}

function buyShopItem(kind, item) {
  if (state.coins < item.cost) {
    showToast("Not enough coins 🪙");
    return;
  }
  state.coins -= item.cost;
  state.shop[kind].push(item.id);
  saveState();
  renderDashboard();
  renderShop();
  showToast(`${item.emoji} ${item.name} purchased!`);
}

function equipShopItem(kind, item) {
  if (kind === "themes") {
    state.shop.activeTheme = item.id;
    applySettings();
  } else if (kind === "outfits") {
    state.shop.activeOutfit = item.id;
  }
  saveState();
  renderShop();
  showToast(`${item.emoji} ${item.name} equipped!`);
}

/* ---------- ACHIEVEMENTS SCREEN ---------- */

function openAchievements() {
  const grid = $("achievements-grid");
  grid.innerHTML = "";
  ACHIEVEMENTS.forEach(ach => {
    const unlocked = state.achievements.includes(ach.id);
    const card = document.createElement("div");
    card.className = "ach-card " + (unlocked ? "unlocked" : "locked");
    card.innerHTML = `
      <div class="ach-emoji">${unlocked ? ach.emoji : "🔒"}</div>
      <div class="ach-name">${ach.name}</div>
      <div class="ach-desc">${ach.desc}</div>
    `;
    grid.appendChild(card);
  });
  showScreen("achievements-screen");
}

/* ---------- BOOT ---------- */

function boot() {
  const hasSave = loadState();

  // Initialize all event listeners once
  initStartScreen();
  initSettings();
  initBackButtons();
  initChallenge();
  initModeButtons();
  initKnowGame();
  initTruthGame();
  initGuessGame();

  if (hasSave && state.coupleName) {
    // Already has a game — go straight to dashboard
    updateStreak();
    applySettings();
    renderDashboard();
    showScreen("dashboard");
  } else {
    applySettings();
    showScreen("start-screen");
  }
}

// Start everything once DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
