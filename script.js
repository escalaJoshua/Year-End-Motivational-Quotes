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
    text: "Maybe someone left, and the quiet they left behind still knows exactly where to find you. Maybe you still reach for your phone to tell them something, then remember. I wish you could see what I see: not someone who was too hard to love, but someone who loved with an open heart, even when it cost them. You do not have to be over it by the end of the year. You only have to be kind to the person who is learning how to live around the ache.",
    signoff: "Being left does not mean you were not worth staying for."
  },
  {
    text: "There may be a name you still say in your head when something beautiful happens. A chair that looks too empty. A date on the calendar you hoped would feel easier by now. Grief does not keep time the way the year does; it comes in waves, even when you thought you had found shore. You do not have to make the missing smaller to prove you are healing. The love was real. Of course you still feel where it used to live.",
    signoff: "You are allowed to carry love and keep living."
  },
  {
    text: "Some days, getting through the day was the whole story. You answered what you could, let the rest wait, and made it to bed with a heart that had been doing its best in the dark. Maybe nobody saw how much it took not to give up on yourself. I hope you know that survival is not an empty chapter. It is the page where, despite everything, you stayed. You are still here—and that matters more than a neat list of things achieved.",
    signoff: "I’m glad the story still has you in it."
  },
  {
    text: "If the person you loved became a stranger, if promises turned into silence, if you had to walk away while some part of you was begging to be chosen—please do not turn their leaving into a verdict on your worth. You can miss them and know you deserved better. You can wish it had worked and still be proud you stopped abandoning yourself to keep it alive. Both things can be true. Healing may be quiet, but every time you choose yourself, it is happening.",
    signoff: "You deserved the same tenderness you kept giving away."
  },
  {
    text: "I know there were nights you reread old messages, looking for the moment everything changed, as if finding it could make the hurt make sense. You may never get the explanation you deserve. That is unfair, and it is okay to say so. But their silence is not the final word on your story. One day, slowly, the memories will take up less of the room. Until then, you do not have to pretend you are fine just to make other people comfortable.",
    signoff: "You can miss them without going back to what hurt you."
  },
  {
    text: "You were carrying more than you told anyone: the bill you worried about, the family member you tried to hold together, the work that followed you home, the fear you swallowed so everyone else could feel safe. If you got tired, it was because you were carrying something heavy—not because you were weak. You are allowed to put some of it down. You are allowed to need someone. You do not have to earn rest by reaching the point where you have nothing left.",
    signoff: "You were a person in need of care, not a problem to solve."
  },
  {
    text: "Maybe this year you became very good at saying, “I’m okay,” because explaining the truth felt like one more thing you could not manage. I wish someone had sat beside you without asking you to make it sound smaller. You should not have had to be cheerful to be loved, useful to be kept, or easy to understand to be worth listening to. The tired, quiet, uncertain version of you deserved company too.",
    signoff: "You did not have to perform being okay to deserve love."
  },
  {
    text: "You might be mourning a life you thought you would have by now: the home, the family, the work, the person who said they would stay. It can hurt to watch the calendar move when your heart is still standing in the room where the plan fell apart. You are not foolish for wanting those things. And you are not behind because life took a turn you did not choose. There is still a life here, with you in it, worthy of care today.",
    signoff: "Your life is not over just because one dream changed."
  },
  {
    text: "For every version of you that you had to leave behind this year, I hope you can offer a little forgiveness. The you who stayed too long was trying to believe in love. The you who snapped was exhausted. The you who disappeared was trying to survive what they did not know how to explain. You can wish you had done some things differently without deciding you are beyond understanding. You were learning with the heart and strength you had then.",
    signoff: "You are allowed to forgive the person you were while hurting."
  },
  {
    text: "There were moments you thought you could not do one more hard thing, and then the morning came and you did the next small thing anyway. Not because it did not hurt. Not because you had some secret strength that never ran out. You did it because somewhere inside the hurting, you were still trying to care for your own life. If nobody has said it clearly: that was brave. You should not have had to be brave so often, but you were.",
    signoff: "I hope you get to be held, not just be strong."
  },
  {
    text: "As the year ends, you may still be carrying a heartbreak nobody knows how to ask about, a grief that returns without warning, or a struggle you have hidden so well that people assume you are fine. You do not have to arrive in January healed, hopeful, or ready to explain yourself. Come as you are. Take one breath, then another. Let tomorrow be a day you meet when it comes. For tonight, you have already made it through enough.",
    signoff: "You can begin again without pretending it never hurt."
  },
  {
    text: "Before you call this year a failure, remember the things nobody could put on a chart: how many times you wiped your face and went back out, how carefully you loved even after love had hurt you, how you kept a small corner of yourself open to the possibility that things might feel different someday. You are not only what you lost, what you missed, or what you could not finish. You are also the person who made it through all of it.",
    signoff: "I hope you stay long enough to meet the softer days."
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
