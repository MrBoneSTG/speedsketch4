const defaultRules = [
  "Eyes closed", "Non-dominant hand", "Continuous line",
  "Only straight lines", "Only curved lines", "Only dots",
  "Draw it as a robot", "Draw it as a baby version",
  "Draw it underwater", "Draw it as a monster",
  "Draw without looking at the paper", "Draw with giant strokes",
  "Draw using only triangles", "Draw using only circles"
];

const chaosRules = [
  "Spin every 5 seconds", "Draw with your foot", "Draw while humming loudly",
  "Draw upside down", "Draw with your paper on the floor"
];

const kidsSubjects = [
  "A happy sun", "A smiling cat", "A rainbow", "A rocket ship",
  "A friendly monster", "A unicorn", "A big tree"
];

const defaultSubjects = [
  "A dinosaur", "A cat wearing a hat", "A robot butler",
  "A wizard casting a spell", "A flying bicycle",
  "A shark playing guitar", "A castle in the sky",
  "A superhero", "A penguin", "A dragon",
  "A haunted toaster", "A turtle racing a rabbit",
  "A clown who is very tired", "A treasure chest"
];

let rules = [...defaultRules];
let subjects = [...defaultSubjects];

let timerInterval = null;
let soundEnabled = false;

window.onload = function () {
  const savedRules = localStorage.getItem("customRules");
  const savedSubjects = localStorage.getItem("customSubjects");

  if (savedRules) {
    rules = JSON.parse(savedRules);
    document.getElementById("customRules").value = rules.join("\n");
  }

  if (savedSubjects) {
    subjects = JSON.parse(savedSubjects);
    document.getElementById("customSubjects").value = subjects.join("\n");
  }

  document.getElementById("soundToggle").addEventListener("change", e => {
    soundEnabled = e.target.checked;
  });
};

function playSound() {
  if (!soundEnabled) return;
  const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg");
  audio.play();
}

function animateText(id) {
  const el = document.getElementById(id);
  el.classList.remove("show");
  setTimeout(() => el.classList.add("show"), 50);
}

function generate() {
  const mode = document.getElementById("mode").value;

  let rulePool = [...rules];
  let subjectPool = [...subjects];

  if (mode === "chaos") rulePool = [...rulePool, ...chaosRules];
  if (mode === "kids") subjectPool = [...kidsSubjects];

  const rule = rulePool[Math.floor(Math.random() * rulePool.length)];
  const subject = subjectPool[Math.floor(Math.random() * subjectPool.length)];

  document.getElementById("rule").innerText = "Rule: " + rule;
  document.getElementById("subject").innerText = "Subject: " + subject;

  animateText("rule");
  animateText("subject");
  playSound();

  startTimer();
}

function startTimer() {
  const time = parseInt(document.getElementById("timerSelect").value);
  const display = document.getElementById("timerDisplay");

  clearInterval(timerInterval);

  if (time === 0) {
    display.innerText = "";
    return;
  }

  let remaining = time;
  display.innerText = remaining;

  timerInterval = setInterval(() => {
    remaining--;
    display.innerText = remaining;

    if (remaining <= 0) {
      clearInterval(timerInterval);
      display.innerText = "Time's up!";
      playSound();
    }
  }, 1000);
}

function saveCustomLists() {
  const customRulesText = document.getElementById("customRules").value.trim();
  const customSubjectsText = document.getElementById("customSubjects").value.trim();

  if (customRulesText.length > 0) {
    rules = customRulesText.split("\n").map(r => r.trim()).filter(r => r !== "");
    localStorage.setItem("customRules", JSON.stringify(rules));
  } else {
    rules = [...defaultRules];
    localStorage.removeItem("customRules");
  }

  if (customSubjectsText.length > 0) {
    subjects = customSubjectsText.split("\n").map(s => s.trim()).filter(s => s !== "");
    localStorage.setItem("customSubjects", JSON.stringify(subjects));
  } else {
    subjects = [...defaultSubjects];
    localStorage.removeItem("customSubjects");
  }

  alert("Custom lists saved!");
}
