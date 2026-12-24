const colors = [
  { name: "BLUE", value: "#dceaf2" },
  { name: "YELLOW", value: "#f4e7b4" },
  { name: "PINK", value: "#f1dfe5" },
  { name: "GREEN", value: "#deeadb" },
  { name: "RED", value: "#efdcd7" },
  { name: "ORANGE", value: "#f2e0ce" }
];

const messages = [
  {
    text: "Hi, I hope you know how proud I am of you. This year may have asked too much from you. You probably carried hopes, disappointments, fears, and responsibilities that nobody else could see, yet you still found a reason to wake up and try again. I wish I could sit beside you and tell you that the effort you gave was real, and that you never had to be perfect to deserve peace.",
    signoff: "You have done your best, and I am so glad you are here. 🫶"
  },
  {
    text: "Before you judge this year, please remember the moments no one was watching. Remember the morning you thought you could not face anything and did it anyway. Remember the kindness you gave even when your own heart felt tired. You may not realize how many small acts of courage added up to the person reading this today, but I hope you begin to see them now.",
    signoff: "I am celebrating every quiet victory you survived. ✨"
  },
  {
    text: "There may have been days when getting out of bed felt like the hardest thing you did. If you took one step, answered one message, ate one meal, or simply breathed through the pain, that mattered. You may not have felt strong, but strength is not always a loud thing. Sometimes it is the quiet decision to stay and try once more.",
    signoff: "I am so proud that you stayed. 🤍"
  },
  {
    text: "You may look back and only see the things that changed or the plans that broke, but I hope you notice the person who survived them too. You learned things from pain that no comfort could have taught you. You became more careful with your heart, more honest with yourself, and more aware of who and what truly matters. You are not behind in life. You are becoming.",
    signoff: "I believe in every version of you. 🌱"
  },
  {
    text: "I know some things hurt because you cared deeply. The work you gave, the people you trusted, and the dreams you protected mattered, even if the outcome was painful or disappointing. Please do not punish yourself for hoping. It means your heart was brave enough to believe in something better. Carry the lesson, not the blame.",
    signoff: "You were never foolish for caring. 💛"
  },
  {
    text: "If no one has checked on the tired part of you, please let this be that moment. You have carried worry, responsibility, regret, and hope all at once, often while acting as if everything was okay. You do not always have to hold yourself together. You are allowed to rest, to speak honestly, to cry, and to let someone care for you.",
    signoff: "Please let yourself be held, not just be strong. 🤍"
  },
  {
    text: "You do not need to pretend that this year was perfect or that losing things did not hurt. You can miss what was, regret what happened, and still know that you did the best you could in the situation you were in. Please stop being cruel to yourself in the places where you needed understanding most.",
    signoff: "Be gentle with the person who survived this year. 🫂"
  },
  {
    text: "It is easy to look around and feel like everyone is moving ahead except you. But you have no idea how many hidden struggles others are carrying, and they have no idea how brave you have been. Your life is not a race. The fact that you are still opening your heart to tomorrow means you have not given up.",
    signoff: "There is no shame in your pace. 🌿"
  },
  {
    text: "I wish you could forgive yourself the way you forgive someone you truly love. You made mistakes, and you may replay them late at night, wishing you had known better or chosen differently. But you were learning, hurting, tired, and trying all at the same time. That uncertain version of you deserves compassion, not punishment.",
    signoff: "Please forgive yourself for being human. 🕊️"
  },
  {
    text: "Remember the things you once thought would break you. You faced difficult conversations, uncertain mornings, and feelings you could not put into words. You did not always know what to do, but you kept breathing and took the next small step. That is real courage, and it deserves to be remembered.",
    signoff: "You were braver than you thought. 💪"
  },
  {
    text: "As the year ends, I hope you do not feel that you have to arrive at January completely healed or ready. You are allowed to begin again while still feeling unsure. You are allowed to carry hope beside sadness and take one small step while the rest of the path remains unclear. Tomorrow will not ask you to be perfect.",
    signoff: "Come into the new year just as you are. ✨"
  },
  {
    text: "Before you judge this year too harshly, remember the things that may never appear on a list. Maybe you supported someone, listened to a friend, showed up for your family, tried again after a setback, or gave yourself permission to rest. Those moments mattered more than you think. A meaningful life is built one ordinary day at a time.",
    signoff: "Small steps still count as progress. 🌱"
  },
  {
    text: "You deserve to feel proud of the effort you gave this year, not only the results you achieved. Sometimes success looked like finishing an important task. Other times it looked like surviving a hard week or choosing to keep hope alive. Both count. You have been resilient, honest, and willing to grow.",
    signoff: "You have done better than you realize. 💛"
  },
  {
    text: "Whatever this year looked like, it taught you something worth carrying forward. It may have shown you what you value, who supports you, or what you no longer want to tolerate. Take the lessons with you, but do not let old disappointments continue to weigh you down. Leave some burdens in this year and enter the next with lighter hands.",
    signoff: "You are ready for what comes next. 🌟"
  },
  {
    text: "Before this year ends, I hope you take a moment to thank yourself. Thank yourself for staying, trying, learning, asking questions, making mistakes, and choosing to move forward when giving up would have been easier. This year may not have been perfect, but you made it through and gathered strength along the way.",
    signoff: "I am rooting for you in the year ahead. 🫶"
  }
];

const card = document.querySelector("#quote-card");
const quoteText = document.querySelector("#quote-text");
const quoteSignoff = document.querySelector("#quote-signoff");
const colorName = document.querySelector("#color-name");
const button = document.querySelector("#roll-button");
const buttonLabel = document.querySelector("#button-label");
const rollPrompt = document.querySelector("#roll-prompt");
const die = document.querySelector(".die");
const yearLabel = document.querySelector("#footer-year");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");
const musicNote = document.querySelector("#music-note");

let previousColor = -1;
let previousMessage = -1;
let completedRolls = 0;
let isRolling = false;
let audioContext = null;
let musicMaster = null;
let musicTimer = null;
let suspendTimer = null;
let isMusicPlaying = false;
let musicManuallyPaused = false;
let pageIsActive = true;
const musicVoices = new Set();

const melody = [
  { bass: 110, notes: [440, 523.25, 659.25, 523.25] },
  { bass: 87.31, notes: [349.23, 440, 523.25, 440] },
  { bass: 130.81, notes: [392, 523.25, 659.25, 523.25] },
  { bass: 98, notes: [392, 493.88, 587.33, 493.88] }
];

function chooseNewIndex(length, previousIndex) {
  if (length < 2) return 0;

  let index = Math.floor(Math.random() * length);
  while (index === previousIndex) {
    index = Math.floor(Math.random() * length);
  }
  return index;
}

function playTone(frequency, startTime, duration, volume, waveform) {
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();

  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.12);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(envelope);
  envelope.connect(musicMaster);
  oscillator.addEventListener("ended", () => {
    musicVoices.delete(oscillator);
    oscillator.disconnect();
    envelope.disconnect();
  }, { once: true });
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.04);
  musicVoices.add(oscillator);
}

function scheduleMusicLoop(startDelay = 0) {
  if (!isMusicPlaying || !audioContext) return;

  const loopStart = audioContext.currentTime + startDelay + 0.12;
  const barLength = 4;

  melody.forEach((bar, barIndex) => {
    const barStart = loopStart + barIndex * barLength;
    playTone(bar.bass, barStart, 3.8, 0.045, "sine");
    playTone(bar.bass * 2, barStart, 3.6, 0.018, "triangle");
    bar.notes.forEach((frequency, noteIndex) => {
      playTone(frequency, barStart + noteIndex * 0.92, 2.5, 0.11, "sine");
    });
  });

  musicTimer = window.setTimeout(
    scheduleMusicLoop,
    (startDelay + melody.length * barLength) * 1000
  );
}

function setMusicState(playing, status) {
  isMusicPlaying = playing;
  musicToggle.setAttribute("aria-pressed", String(playing));
  musicLabel.textContent = playing ? "Pause gentle music" : "Play gentle music";
  musicNote.textContent = status;
}

async function startMusic(startDelay = 0) {
  if (!pageIsActive || document.hidden) return;

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextConstructor) {
    musicNote.textContent = "Audio playback isn’t available in this browser.";
    musicToggle.disabled = true;
    return;
  }

  musicToggle.disabled = true;

  try {
    if (!audioContext) {
      audioContext = new AudioContextConstructor();
      musicMaster = audioContext.createGain();
      musicMaster.gain.value = 0.0001;
      musicMaster.connect(audioContext.destination);
    }

    window.clearTimeout(suspendTimer);
    await audioContext.resume();
    if (!pageIsActive || document.hidden) {
      await audioContext.suspend();
      return;
    }

    const now = audioContext.currentTime;
    musicMaster.gain.cancelScheduledValues(now);
    musicMaster.gain.setValueAtTime(0.0001, now);
    musicMaster.gain.setValueAtTime(0.0001, now + startDelay);
    musicMaster.gain.exponentialRampToValueAtTime(0.42, now + startDelay + 1.6);
    setMusicState(
      true,
      startDelay ? "Your instrumental will begin with the quote." : "Playing a soft, original instrumental."
    );
    scheduleMusicLoop(startDelay);
  } catch (error) {
    setMusicState(false, "Music couldn’t start. Please try again.");
    console.error("Unable to start background music.", error);
  } finally {
    musicToggle.disabled = false;
  }
}

function pauseMusic() {
  setMusicState(false, "Music paused.");
  window.clearTimeout(musicTimer);
  const now = audioContext.currentTime;
  musicMaster.gain.cancelScheduledValues(now);
  musicMaster.gain.setTargetAtTime(0.0001, now, 0.12);
  musicVoices.forEach((voice) => voice.stop(now + 0.5));
  suspendTimer = window.setTimeout(() => {
    if (!isMusicPlaying && audioContext.state === "running") {
      audioContext.suspend();
    }
  }, 600);
}

function toggleMusic() {
  if (isMusicPlaying) {
    musicManuallyPaused = true;
    pauseMusic();
  } else {
    musicManuallyPaused = false;
    startMusic();
  }
}

function rollForNote() {
  if (isRolling) return;

  isRolling = true;
  button.disabled = true;
  const rollDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1.15;
  if (!isMusicPlaying && !musicManuallyPaused) {
    startMusic(rollDelay);
  }

  const colorIndex = chooseNewIndex(colors.length, previousColor);
  const messageIndex = chooseNewIndex(messages.length, previousMessage);
  const color = colors[colorIndex];
  const message = messages[messageIndex];
  const face = colorIndex + 1;
  const rotationsByFace = {
    1: [90, 0, 0],
    2: [0, 0, -90],
    3: [0, 0, 0],
    4: [180, 0, 0],
    5: [0, 0, 90],
    6: [-90, 0, 0]
  };
  const [faceX, faceY, faceZ] = rotationsByFace[face];
  const extraTurns = 2 + Math.floor(Math.random() * 3);

  previousColor = colorIndex;
  previousMessage = messageIndex;
  completedRolls += extraTurns;
  card.hidden = true;
  die.style.transform = "rotateX(" + (faceX + completedRolls * 360) + "deg) rotateY("
    + (faceY + completedRolls * 360) + "deg) rotateZ(" + (faceZ + completedRolls * 360) + "deg)";

  window.setTimeout(() => {
    card.style.setProperty("--card-color", color.value);
    colorName.textContent = color.name;
    quoteText.textContent = message.text;
    quoteSignoff.textContent = message.signoff;
    card.hidden = false;
    card.classList.remove("is-revealing");
    void card.offsetWidth;
    card.classList.add("is-revealing");
    if (isMusicPlaying) {
      musicNote.textContent = "Playing a soft, original instrumental.";
    }
    buttonLabel.textContent = "ROLL AGAIN";
    rollPrompt.textContent = "The die landed on " + face + " — your color is " + color.name.toLowerCase() + ".";
    button.disabled = false;
    isRolling = false;
  }, rollDelay * 1000);
}

button.addEventListener("click", rollForNote);
musicToggle.addEventListener("click", toggleMusic);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && isMusicPlaying) {
    pauseMusic();
  }
});
window.addEventListener("pagehide", () => {
  pageIsActive = false;
  if (isMusicPlaying) {
    pauseMusic();
  }
});
window.addEventListener("pageshow", () => {
  pageIsActive = true;
});
yearLabel.textContent = new Date().getFullYear();
