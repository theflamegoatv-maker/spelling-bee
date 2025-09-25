const words = [
  "elephant", "banana", "giraffe", "umbrella", "xylophone",
  "mountain", "computer", "library", "science", "language",
  "keyboard", "internet", "python", "javascript", "window",
  "school", "teacher", "student", "holiday", "calendar",
  "pencil", "notebook", "backpack", "airplane", "planet",
  "ocean", "forest", "desert", "river", "island",
  "galaxy", "gravity", "energy", "volcano", "tornado", "blox fruits", "forsaken","demon slayer", "one piece", "naruto", "attack on titan", "steal a brainrot", "evade", "youtube", "school is prison", "roblox", "robux", "adopt me", "bloxburg", "meep city", "arsenal", "robust", "jailbreak", "barry prison run", "Chargoggagoggmanchauggagoggchaubunagungamaugg", "bee", "butterfly", "caterpillar", "dragonfly", "firefly", "grasshopper", "ladybug", "mosquito", "praying mantis", "scarab", "stick insect", "termite", "wasp", "ant", "beetle", "cockroach", "cricket", "flea", "fly", "gnat", "horsefly", "louse", "midge", "silverfish", "weevil", "aphid", "earwig", "fruit fly", "mayfly", "sawfly", "springtail", "thrips", "walking stick", "zombie fly", "spelling bee", "quiz", "challenge", "fun", "learning", "practice", "improvement", "memory", "focus", "concentration", "motivation", "determination", "success", "achievement", "goal", "effort", "persistence", "resilience", "adaptability", "creativity", "innovation", "curiosity", "exploration", "discovery", "inspiration", "enthusiasm", "passion", "dedication", "commitment", "teamwork", "collaboration", "communication", "leadership", "organization", "planning", "time management", "productivity", "efficiency", "strategy", "analysis", "problem-solving", "decision-making", "critical thinking", "empathy", "compassion", "kindness", "respect", "integrity", "honesty", "trustworthiness", "responsibility", "accountability", "self-discipline", "self-motivation", "self-confidence", "self-awareness", "self-improvement", "fisch", "fischers", "fischer", "fischer's", "fischer price", "fischer price's", "market", "marketing", "marketplace", "market research", "market analysis", "market trends", "market share", "market segmentation", "market positioning", "market strategy", "market development", "market expansion", "market penetration", "market growth", "market competition", "market dynamics", "market demand", "market supply", "market equilibrium", "market price", "market value", "stock market", "financial market", "real estate market", "labor market", "commodity market", "foreign exchange market", "insurance market"
];

let currentWord = "";
let startTime = 0;

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(utterance);
}

function getNewWord() {
  currentWord = words[Math.floor(Math.random() * words.length)];
  speak(currentWord);
  document.getElementById("wordPrompt").textContent = "Spell the word you just heard.";
  document.getElementById("feedback").textContent = "";
  document.getElementById("userInput").value = "";
  document.getElementById("userInput").focus();
  startTime = Date.now(); // Start timing
}

function checkAnswer() {
  const userInput = document.getElementById("userInput").value.trim().toLowerCase();
  const feedback = document.getElementById("feedback");
  const timeTaken = ((Date.now() - startTime) / 1000).toFixed(2); // seconds

  if (userInput === currentWord.toLowerCase()) {
    feedback.textContent = `Correct, Nice Job! ⏱️ You typed it in ${timeTaken} seconds.`;
    feedback.className = "correct";
    speak("Correct, Nice Job!");
    setTimeout(getNewWord, 2000); // Wait before next word
  } else {
    feedback.textContent = `Incorrect, Try Again! ⏱️ You took ${timeTaken} seconds.`;
    feedback.className = "incorrect";
    speak("Incorrect, Try Again!");
  }
}

document.getElementById("startBtn").addEventListener("click", getNewWord);
document.getElementById("submitBtn").addEventListener("click", checkAnswer);

// Handle Enter key
document.getElementById("userInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    checkAnswer();
  }
});