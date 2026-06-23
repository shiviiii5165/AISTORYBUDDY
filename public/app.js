/* ═══════════════════════════════════════════════════════════════
   PEBLO — Pip's Story Time
   Full Application Logic
   ═══════════════════════════════════════════════════════════════ */

// ───────────────────────────────────────
// STORY DATA — 6 Stories, 3 Questions Each
// ───────────────────────────────────────

const STORIES = [
  {
    id: 0, emoji: '🚀', title: "Pip's Lost Gear on Mars", ageGroup: '4-6',
    themeColor: '#7C4DFF', themeLight: '#B388FF',
    gradient: ['#1A0A3E', '#7C4DFF', '#311B92'],
    text: `One sunny morning on planet Mars, Pip the robot woke up and stretched his shiny arms. "Oh no!" said Pip. "My golden gear is missing!" Pip looked under his bed. Not there! He looked behind the big red rock. Not there either!\n\nThen Pip saw tiny footprints in the red sand. He followed them all the way to a little cave. Inside the cave, a baby Martian mouse was using the golden gear as a tiny wheel for her toy car!\n\n"Please, can I have my gear back?" asked Pip kindly. The little mouse looked sad. Pip had an idea! He made her a brand new wheel from a shiny pebble.\n\nThe mouse squeaked happily and gave back the gear. Pip put it on and did a happy spin! "Making friends is the best adventure!" said Pip. ✨`,
    questions: [
      { q: "What colour was Pip's lost gear?", opts: ["Silver", "Golden", "Red", "Blue"], ans: "Golden" },
      { q: "Where did Pip find the baby mouse?", opts: ["Under his bed", "Behind a rock", "In a little cave", "In a spaceship"], ans: "In a little cave" },
      { q: "What did Pip make for the mouse?", opts: ["A toy car", "A new wheel from a pebble", "A sandwich", "A hat"], ans: "A new wheel from a pebble" },
    ],
  },
  {
    id: 1, emoji: '🌊', title: "The Singing Dolphin's Secret", ageGroup: '4-6',
    themeColor: '#00BCD4', themeLight: '#80DEEA',
    gradient: ['#002233', '#00BCD4', '#006064'],
    text: `Deep in the blue ocean, there lived a dolphin named Dali. Dali loved to sing, but whenever she sang, all the fish swam away!\n\n"Why does everyone leave?" Dali asked the old turtle, Grandpa Shell. "Maybe you are singing too loud, little one," said Grandpa Shell with a smile.\n\nDali tried singing softly. The tiny clownfish peeked out. Then the seahorses came closer. Soon, a whole choir of sea creatures was singing along with Dali! A jellyfish even started glowing in rhythm with the music!\n\n"I don't need to be the loudest," said Dali. "I just need to make room for everyone!" That night, the whole ocean hummed a beautiful lullaby together. 🎵`,
    questions: [
      { q: "What was the dolphin's name?", opts: ["Dolly", "Dali", "Danny", "Dino"], ans: "Dali" },
      { q: "Who gave Dali advice?", opts: ["A shark", "A starfish", "Grandpa Shell the turtle", "A crab"], ans: "Grandpa Shell the turtle" },
      { q: "What did the jellyfish do?", opts: ["Ran away", "Started glowing in rhythm", "Fell asleep", "Ate a fish"], ans: "Started glowing in rhythm" },
    ],
  },
  {
    id: 2, emoji: '🌿', title: "The Brave Little Firefly", ageGroup: '7-9',
    themeColor: '#66BB6A', themeLight: '#A5D6A7',
    gradient: ['#0A1F0A', '#66BB6A', '#1B5E20'],
    text: `In the heart of the Sundarbans jungle, a little firefly named Jugnu felt different from others. While all the other fireflies glowed bright yellow, Jugnu's light was a tiny, flickering green.\n\n"Your light is too weak," laughed the bigger fireflies. Jugnu felt sad and hid behind a leaf.\n\nOne dark monsoon night, a family of lost baby frogs cried at the edge of a deep marsh. "Help! We can't find our way home!" they croaked. The big fireflies tried to help, but their bright yellow light reflected off the water and confused the frogs even more!\n\nThen little Jugnu flew down. His soft green glow was gentle and didn't bounce off the water. "Follow my light!" said Jugnu. Step by step, he led every single frog safely home.\n\nFrom that day on, everyone in the jungle knew: even the smallest light can guide the way. Jugnu never hid behind a leaf again. ✨`,
    questions: [
      { q: "What colour was Jugnu's light?", opts: ["Bright yellow", "Flickering green", "Deep red", "Blue"], ans: "Flickering green" },
      { q: "Why couldn't the bright fireflies help the frogs?", opts: ["They were too scared", "Their light reflected off the water", "They flew too high", "They fell asleep"], ans: "Their light reflected off the water" },
      { q: "Where is the story set?", opts: ["Amazon forest", "Sundarbans jungle", "African savanna", "Arctic tundra"], ans: "Sundarbans jungle" },
    ],
  },
  {
    id: 3, emoji: '🏰', title: "The Dragon Who Loved Books", ageGroup: '7-9',
    themeColor: '#FFAB40', themeLight: '#FFE082',
    gradient: ['#2A1A00', '#FFAB40', '#E65100'],
    text: `In a kingdom called Kitaabia, everyone feared the dragon on the hill. "He burns everything!" cried the villagers. But the truth was, Agni the dragon was just... clumsy. Every time he sneezed, fire came out! And he sneezed a LOT because of the dusty old cave.\n\nOne day, a brave girl named Meera climbed the hill carrying a heavy bag. "Are you here to fight me?" asked Agni nervously. "No, silly! I brought you books!" said Meera. "Your cave is dusty because it's empty. Books will fill it up and stop the dust!"\n\nAgni carefully opened a book with his big claws. It was a story about a brave knight. He read all night! Then another book. And another! The more books he read, the less he sneezed.\n\nSoon, Agni turned his cave into the kingdom's first library. Children climbed the hill every day — not to fight the dragon, but to hear him read stories in his deep, rumbling, cozy voice. 📚`,
    questions: [
      { q: "Why did Agni the dragon sneeze fire?", opts: ["He was angry", "He was sick", "His cave was dusty", "He ate spicy food"], ans: "His cave was dusty" },
      { q: "What did Meera bring to the dragon?", opts: ["A sword", "Books", "Food", "Medicine"], ans: "Books" },
      { q: "What did Agni turn his cave into?", opts: ["A restaurant", "A school", "The kingdom's first library", "A hospital"], ans: "The kingdom's first library" },
    ],
  },
  {
    id: 4, emoji: '🔬', title: "Why Does the Moon Glow?", ageGroup: '10-12',
    themeColor: '#42A5F5', themeLight: '#90CAF9',
    gradient: ['#0A1929', '#42A5F5', '#0D47A1'],
    text: `Aarav stared at the full moon from his balcony in Jaipur. "Dadi, does the moon have its own light?" he asked his grandmother.\n\n"What do you think?" Dadi smiled and handed him a cricket ball and a torch. "Hold the ball in front of you and shine the torch on it from the side," she said.\n\nAarav did it. One side of the ball lit up brightly, while the other stayed dark! "The moon is like this ball!" Aarav said excitedly. "It doesn't glow by itself — the Sun shines on it, and we see the reflected light!"\n\n"Exactly!" said Dadi. "And when the Earth comes between the Sun and Moon, it blocks the light. That's called a lunar eclipse."\n\nAarav looked up at the moon again. Now it wasn't just a glowing circle — it was a giant mirror in space, catching sunlight and sharing it with the night. "Science makes everything more magical, not less," Aarav whispered. 🌙`,
    questions: [
      { q: "Does the moon produce its own light?", opts: ["Yes, it has fire inside", "No, it reflects the Sun's light", "Yes, it's made of glowing rocks", "No, it uses electricity"], ans: "No, it reflects the Sun's light" },
      { q: "What objects did Dadi use to explain?", opts: ["A cricket ball and a torch", "A globe and a candle", "A mirror and a lamp", "A coin and a flashlight"], ans: "A cricket ball and a torch" },
      { q: "What happens during a lunar eclipse?", opts: ["The Moon turns blue", "The Sun disappears", "Earth comes between Sun and Moon", "The Moon moves behind a star"], ans: "Earth comes between Sun and Moon" },
    ],
  },
  {
    id: 5, emoji: '🎨', title: "The Color That Ran Away", ageGroup: '10-12',
    themeColor: '#EC407A', themeLight: '#F48FB1',
    gradient: ['#2A0A1A', '#EC407A', '#880E4F'],
    text: `In an artist's paint box, all the colors lived happily together. Red was bold, Blue was calm, Yellow was cheerful, and Green was wise. But one morning, the color Indigo felt unappreciated.\n\n"Nobody ever picks me first!" Indigo cried. "Everyone loves Red and Blue, but I'm just... in between." So Indigo ran away from the paint box!\n\nAt first, the other colors didn't notice. But when the artist tried to paint a sunset, something was wrong. The sky between blue and violet looked... empty. When she painted a peacock, the feathers looked dull without Indigo's magic. Even the rainbow had a gap!\n\n"We need Indigo back!" the colors agreed. They sent a message on the wind: "Dear Indigo, without you, no rainbow is complete. You're not 'in between' — you're the bridge that connects us all."\n\nIndigo came home. And from that day, every rainbow shone brighter, because every color knew: there is no such thing as an unimportant color. 🌈`,
    questions: [
      { q: "Why did Indigo run away?", opts: ["The artist spilled it", "It felt unappreciated", "It was too hot", "The other colors bullied it"], ans: "It felt unappreciated" },
      { q: "What looked wrong without Indigo?", opts: ["The grass", "The sunset, peacock, and rainbow", "The clouds", "The ocean"], ans: "The sunset, peacock, and rainbow" },
      { q: "What was the message to Indigo?", opts: [`"Come back or else!"`, `"We found a replacement"`, `"You're the bridge that connects us all"`, `"We don't need you"`], ans: `"You're the bridge that connects us all"` },
    ],
  },
];

// ───────────────────────────────────────
// GAME STATE
// ───────────────────────────────────────

const gameState = {
  starsPerStory: {},
  completedStories: new Set(),
  unlockedStories: new Set([0, 1]),
  get totalStars() {
    return Object.values(this.starsPerStory).reduce((a, b) => a + b, 0);
  },
  get maxStars() { return STORIES.length * 3; },
  completeStory(id, stars) {
    this.starsPerStory[id] = Math.max(this.starsPerStory[id] || 0, stars);
    this.completedStories.add(id);
    if (id + 1 < STORIES.length) this.unlockedStories.add(id + 1);
    this.save();
  },
  save() {
    localStorage.setItem('peblo_state', JSON.stringify({
      stars: this.starsPerStory,
      completed: [...this.completedStories],
      unlocked: [...this.unlockedStories],
    }));
  },
  load() {
    try {
      const saved = JSON.parse(localStorage.getItem('peblo_state'));
      if (saved) {
        this.starsPerStory = saved.stars || {};
        this.completedStories = new Set(saved.completed || []);
        this.unlockedStories = new Set(saved.unlocked || [0, 1]);
      }
    } catch (e) { /* fresh start */ }
  }
};

gameState.load();

// ───────────────────────────────────────
// BACKGROUND CANVAS (Floating Stars)
// ───────────────────────────────────────

const bgCanvas = document.getElementById('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');
let stars = [];

function initBgCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  stars = [];
  for (let i = 0; i < 30; i++) {
    stars.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      size: Math.random() * 2.5 + 1,
      speed: Math.random() * 0.3 + 0.1,
      opacity: Math.random() * 0.5 + 0.2,
      phase: Math.random() * Math.PI * 2,
    });
  }
}

function animateBg(time) {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  const t = time * 0.001;
  for (const s of stars) {
    s.y -= s.speed;
    if (s.y < -5) { s.y = bgCanvas.height + 5; s.x = Math.random() * bgCanvas.width; }
    const op = s.opacity * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + s.phase)));
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    bgCtx.fillStyle = `rgba(255,255,255,${op.toFixed(2)})`;
    bgCtx.fill();
  }
  requestAnimationFrame(animateBg);
}

window.addEventListener('resize', initBgCanvas);
initBgCanvas();
requestAnimationFrame(animateBg);

// ───────────────────────────────────────
// PIP ROBOT PAINTER (Canvas 2D)
// ───────────────────────────────────────

function drawPip(canvas, mood = 'idle', anim = 0.5) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width = canvas.clientWidth * 2;
  const h = canvas.height = canvas.clientHeight * 2;
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2;
  const s = w / 180;

  // Glow
  const glow = ctx.createRadialGradient(cx, cy + 10 * s, 0, cx, cy + 10 * s, 60 * s);
  glow.addColorStop(0, 'rgba(108,60,225,0.25)');
  glow.addColorStop(1, 'rgba(108,60,225,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Sound waves
  if (mood === 'speaking') {
    ctx.strokeStyle = `rgba(79,195,247,${(0.4 * (1 - anim)).toFixed(2)})`;
    ctx.lineWidth = 2.5 * s;
    ctx.beginPath();
    ctx.arc(cx, cy, (50 + 25 * anim) * s, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = `rgba(79,195,247,${(0.15 * (1 - anim)).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(cx, cy, (50 + 50 * anim) * s, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Body
  roundRect(ctx, cx - 32.5 * s, cy - 22.5 * s, 65 * s, 75 * s, 18 * s, '#6C3CE1');

  // Arms
  ctx.lineCap = 'round';
  ctx.lineWidth = 6 * s;
  ctx.strokeStyle = '#4FC3F7';

  if (mood === 'celebrating' || mood === 'waving') {
    const armAng = Math.sin(anim * Math.PI * 2) * 10 * s;
    ctx.beginPath(); ctx.moveTo(cx - 33 * s, cy + 10 * s); ctx.lineTo(cx - 58 * s, cy - 20 * s + armAng); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 33 * s, cy + 10 * s); ctx.lineTo(cx + 58 * s, cy - 25 * s - armAng); ctx.stroke();
  } else {
    const armW = mood === 'speaking' ? Math.sin(anim * Math.PI * 2) * 4 * s : 0;
    ctx.beginPath(); ctx.moveTo(cx - 33 * s, cy + 12 * s); ctx.lineTo(cx - 48 * s, cy + 28 * s + armW); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 33 * s, cy + 12 * s); ctx.lineTo(cx + 48 * s, cy + 28 * s - armW); ctx.stroke();
  }

  // Head
  ctx.fillStyle = '#4FC3F7';
  ctx.beginPath();
  ctx.arc(cx, cy - 28 * s, 38 * s, 0, Math.PI * 2);
  ctx.fill();

  // Antenna
  ctx.strokeStyle = '#9E9E9E';
  ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(cx, cy - 66 * s); ctx.lineTo(cx, cy - 82 * s); ctx.stroke();
  ctx.fillStyle = '#FFD93D';
  ctx.beginPath(); ctx.arc(cx, cy - 84 * s, 5 * s, 0, Math.PI * 2); ctx.fill();

  // Face screen
  roundRect(ctx, cx - 25 * s, cy - 45 * s, 50 * s, 34 * s, 8 * s, '#0D0D2B');

  // Eyes
  if (mood === 'celebrating') {
    ctx.strokeStyle = '#4ADE80';
    ctx.lineWidth = 2.5 * s;
    ctx.beginPath(); ctx.arc(cx - 12 * s, cy - 28 * s, 6 * s, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 12 * s, cy - 28 * s, 6 * s, Math.PI, 0); ctx.stroke();
  } else if (mood === 'thinking') {
    ctx.fillStyle = '#FFD93D';
    const dots = Math.floor(anim * 4) % 4;
    for (let i = 0; i < dots; i++) {
      ctx.beginPath();
      ctx.arc(cx - 10 * s + i * 10 * s, cy - 28 * s, 2.5 * s, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (mood === 'sad') {
    ctx.fillStyle = '#FF6B9D';
    ctx.beginPath(); ctx.ellipse(cx - 12 * s, cy - 26 * s, 3.5 * s, 2.5 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 12 * s, cy - 26 * s, 3.5 * s, 2.5 * s, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    const eyeColor = mood === 'speaking' ? '#FFD93D' : '#4ADE80';
    const eyeH = (mood === 'idle' && Math.sin(anim * Math.PI * 8) > 0.95) ? 0.1 : 1;
    ctx.fillStyle = eyeColor;
    ctx.beginPath(); ctx.ellipse(cx - 12 * s, cy - 28 * s, 3.5 * s, 5 * s * eyeH, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 12 * s, cy - 28 * s, 3.5 * s, 5 * s * eyeH, 0, 0, Math.PI * 2); ctx.fill();
  }

  // Chest dots
  const dotColors = ['#FF6B9D', '#4ADE80', '#FFD93D'];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = dotColors[i];
    ctx.beginPath();
    ctx.arc(cx + (-12 + 12 * i) * s, cy + 18 * s, 3.5 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
}

// Animate a Pip canvas
function animatePipCanvas(canvas, mood) {
  let animValue = 0;
  let running = true;
  function loop() {
    if (!running || !canvas.isConnected) return;
    animValue = (animValue + 0.008) % 1;
    drawPip(canvas, mood, animValue);
    requestAnimationFrame(loop);
  }
  loop();
  return () => { running = false; };
}

// ───────────────────────────────────────
// TTS (Text-to-Speech)
// ───────────────────────────────────────

const tts = {
  synth: window.speechSynthesis,
  speaking: false,
  utterance: null,

  speak(text, onEnd) {
    this.stop();
    this.utterance = new SpeechSynthesisUtterance(text);
    this.utterance.lang = 'en-IN';
    this.utterance.rate = 0.85;
    this.utterance.pitch = 1.1;
    this.utterance.onend = () => {
      this.speaking = false;
      if (onEnd) onEnd();
    };
    this.utterance.onerror = () => {
      this.speaking = false;
      if (onEnd) onEnd();
    };
    this.speaking = true;
    this.synth.speak(this.utterance);
  },

  stop() {
    this.synth.cancel();
    this.speaking = false;
  }
};

// ───────────────────────────────────────
// CONFETTI
// ───────────────────────────────────────

function launchConfetti() {
  const colors = ['#FFD93D', '#FF6B9D', '#4FC3F7', '#4ADE80', '#6C3CE1', '#FFAB40'];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.width = (Math.random() * 8 + 6) + 'px';
    el.style.height = (Math.random() * 8 + 6) + 'px';
    el.style.animationDuration = (Math.random() * 2 + 2) + 's';
    el.style.animationDelay = (Math.random() * 0.8) + 's';
    el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  }
}

// ───────────────────────────────────────
// SCREEN ROUTER
// ───────────────────────────────────────

const app = document.getElementById('app');
let currentCleanup = null;

function navigateTo(screenFn, data = {}) {
  if (currentCleanup) currentCleanup();
  tts.stop();
  app.innerHTML = '';
  currentCleanup = screenFn(data);
}

// ───────────────────────────────────────
// SPLASH SCREEN
// ───────────────────────────────────────

function showSplash() {
  const div = document.createElement('div');
  div.className = 'screen splash-screen active';
  div.innerHTML = `
    <canvas class="splash-pip"></canvas>
    <div class="splash-title">✨ Pip's Story Time ✨</div>
    <div class="splash-subtitle">Your magical reading buddy</div>
  `;
  app.appendChild(div);

  const pipCanvas = div.querySelector('.splash-pip');
  pipCanvas.style.width = '180px';
  pipCanvas.style.height = '220px';
  const stopPip = animatePipCanvas(pipCanvas, 'waving');

  const timer = setTimeout(() => navigateTo(showHome), 2800);
  return () => { clearTimeout(timer); stopPip(); };
}

// ───────────────────────────────────────
// HOME SCREEN
// ───────────────────────────────────────

function showHome() {
  const g = gameState;
  const completedCount = g.completedStories.size;
  const progressPct = (completedCount / STORIES.length * 100).toFixed(0);

  const div = document.createElement('div');
  div.className = 'screen home-screen active';

  let cardsHTML = '';
  STORIES.forEach((story, i) => {
    const unlocked = g.unlockedStories.has(i);
    const completed = g.completedStories.has(i);
    const stars = g.starsPerStory[i] || 0;
    const starsStr = Array(3).fill(0).map((_, si) => si < stars ? '⭐' : '☆').join('');
    const delay = i * 80;

    cardsHTML += `
      <div class="story-card ${unlocked ? '' : 'locked'}" data-id="${i}"
           style="background: linear-gradient(135deg, ${story.themeColor}cc, ${story.themeColor}66);
                  border-color: ${unlocked ? story.themeLight + '66' : 'rgba(255,255,255,0.08)'};
                  ${unlocked ? `box-shadow: 0 5px 20px ${story.themeColor}44;` : ''}
                  animation-delay: ${delay}ms;">
        <div class="card-emoji">${unlocked ? story.emoji : '🔒'}</div>
        <div class="card-title" style="color: ${unlocked ? '#fff' : 'rgba(255,255,255,0.4)'};">${story.title}</div>
        <div class="card-age" style="color: ${unlocked ? '#fff' : 'rgba(255,255,255,0.3)'};">Age ${story.ageGroup}</div>
        <div class="card-stars">${starsStr}</div>
        ${completed ? '<div class="card-check">✓</div>' : ''}
      </div>
    `;
  });

  const pipMsg = completedCount === 0 ? "Tap a story card to begin! 🎉"
    : completedCount >= STORIES.length ? "WOW! You finished all stories! 🏆"
    : completedCount >= 3 ? "You're on fire! Keep going! 🔥"
    : "Great job! Try the next one! 🌟";

  div.innerHTML = `
    <div class="home-top-bar">
      <canvas class="home-pip-mini"></canvas>
      <div class="home-greeting">
        <h2>Hey, Superstar! 🌟</h2>
        <p>Pick a story to explore!</p>
      </div>
      <div class="star-counter">⭐ ${g.totalStars}/${g.maxStars}</div>
    </div>

    <div class="progress-section">
      <div class="progress-label">
        <span>📚 ${completedCount}/${STORIES.length} stories completed</span>
        ${completedCount >= 3 ? '<span>🔥 On Fire!</span>' : ''}
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width: ${progressPct}%;"></div>
      </div>
    </div>

    <div class="story-grid">${cardsHTML}</div>

    <div class="pip-bottom-bar">
      <canvas class="pip-bottom-canvas"></canvas>
      <div class="pip-speech-bubble">${pipMsg}</div>
    </div>
  `;

  app.appendChild(div);

  // Animate Pip canvases
  const miniPip = div.querySelector('.home-pip-mini');
  const bottomPip = div.querySelector('.pip-bottom-canvas');
  const stop1 = animatePipCanvas(miniPip, 'idle');
  const stop2 = animatePipCanvas(bottomPip, 'idle');

  // Card clicks
  div.querySelectorAll('.story-card:not(.locked)').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.id);
      navigateTo(showStoryDetail, { story: STORIES[id] });
    });
  });

  return () => { stop1(); stop2(); };
}

// ───────────────────────────────────────
// STORY DETAIL SCREEN
// ───────────────────────────────────────

function showStoryDetail({ story }) {
  const div = document.createElement('div');
  div.className = 'screen story-detail-screen active';
  div.style.background = `linear-gradient(180deg, ${story.gradient[0]}, ${story.gradient[1]}55, ${story.gradient[2]})`;

  let quizState = { phase: 'story', qIndex: 0, correct: 0, selected: null, mood: 'idle' };
  let pipStopFn = null;

  function render() {
    const q = story.questions[quizState.qIndex];

    let quizHTML = '';
    if (quizState.phase === 'quiz') {
      const optLetters = ['A', 'B', 'C', 'D'];
      const optColors = ['#FF6B9D', '#4FC3F7', '#FFD93D', '#4ADE80'];
      const dots = story.questions.map((_, di) => {
        if (di < quizState.qIndex) return '<div class="quiz-dot done"></div>';
        if (di === quizState.qIndex) return '<div class="quiz-dot current"></div>';
        return '<div class="quiz-dot"></div>';
      }).join('');

      const optsHTML = q.opts.map((opt, oi) => {
        let cls = 'option-tile';
        let icon = '';
        if (quizState.selected !== null) {
          cls += ' disabled';
          if (opt === quizState.selected) {
            if (opt === q.ans) { cls += ' correct'; icon = '<span class="option-icon">✅</span>'; }
            else { cls += ' wrong'; icon = '<span class="option-icon">❌</span>'; }
          }
        }
        return `
          <div class="${cls}" data-opt="${oi}" style="animation-delay: ${100 + oi * 80}ms;">
            <div class="option-letter" style="background: ${optColors[oi]};">${optLetters[oi]}</div>
            <div class="option-text">${opt}</div>
            ${icon}
          </div>
        `;
      }).join('');

      let feedbackHTML = '';
      if (quizState.selected !== null) {
        if (quizState.selected === q.ans) {
          feedbackHTML = '<div class="quiz-feedback correct">🎉 Awesome! That\'s correct!</div>';
        } else {
          feedbackHTML = `<div class="quiz-feedback wrong">🤔 Not quite! The answer was: ${q.ans}</div>`;
        }
      }

      quizHTML = `
        <div class="glass-card quiz-section" style="animation-delay: 0.1s;">
          <div class="quiz-header">
            <span class="emoji">❓</span>
            <div>
              <div class="quiz-meta">Question ${quizState.qIndex + 1} of ${story.questions.length}</div>
              <div class="quiz-question-text">${q.q}</div>
            </div>
          </div>
          <div class="quiz-progress-dots">${dots}</div>
          ${optsHTML}
          ${feedbackHTML}
        </div>
      `;
    }

    let readBtnLabel, readBtnDisabled;
    if (quizState.phase === 'story' && !tts.speaking) {
      readBtnLabel = '🎙️ Read Me the Story!';
      readBtnDisabled = false;
    } else if (tts.speaking) {
      readBtnLabel = '⏸️ Stop Reading';
      readBtnDisabled = false;
    } else {
      readBtnLabel = '✅ Story Complete!';
      readBtnDisabled = true;
    }

    div.innerHTML = `
      <div class="story-top-bar">
        <button class="back-btn" id="story-back">←</button>
        <div class="story-top-title">${story.emoji} ${story.title}</div>
      </div>
      <div class="story-content-area" id="story-scroll">
        <div class="story-pip-container"><canvas class="story-pip-canvas"></canvas></div>

        <div class="glass-card ${tts.speaking ? 'reading-active' : ''}">
          <div class="story-header-row">
            <span class="emoji">${story.emoji}</span>
            <h2>The Story</h2>
          </div>
          <div class="story-text-content">${story.text.replace(/\n/g, '<br>')}</div>
        </div>

        <button class="read-btn ${readBtnDisabled ? 'disabled' : ''}" id="read-btn"
                style="background: linear-gradient(135deg, ${story.themeColor}, ${story.themeColor}aa);
                       ${!readBtnDisabled ? `box-shadow: 0 6px 25px ${story.themeColor}66;` : ''}">
          ${readBtnLabel}
        </button>

        ${quizHTML}

        <div style="height: 80px;"></div>
      </div>
    `;

    // Wire events
    div.querySelector('#story-back').addEventListener('click', () => {
      tts.stop();
      navigateTo(showHome);
    });

    const readBtn = div.querySelector('#read-btn');
    if (!readBtnDisabled) {
      readBtn.addEventListener('click', () => {
        if (tts.speaking) {
          tts.stop();
          quizState.mood = 'idle';
          render();
        } else {
          quizState.mood = 'speaking';
          render();
          tts.speak(story.text, () => {
            quizState.phase = 'quiz';
            quizState.mood = 'thinking';
            render();
            setTimeout(() => {
              const scrollEl = div.querySelector('#story-scroll');
              if (scrollEl) scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: 'smooth' });
            }, 300);
          });
        }
      });
    }

    // Quiz option clicks
    div.querySelectorAll('.option-tile:not(.disabled)').forEach(tile => {
      tile.addEventListener('click', () => {
        const optIndex = parseInt(tile.dataset.opt);
        const selected = q.opts[optIndex];
        quizState.selected = selected;

        if (selected === q.ans) {
          quizState.correct++;
          quizState.mood = 'celebrating';
        } else {
          quizState.mood = 'sad';
        }

        render();

        // Auto-advance
        setTimeout(() => {
          quizState.selected = null;
          quizState.qIndex++;
          if (quizState.qIndex >= story.questions.length) {
            // Quiz finished! Go to results
            gameState.completeStory(story.id, quizState.correct);
            navigateTo(showResults, { story, starsEarned: quizState.correct });
          } else {
            quizState.mood = 'thinking';
            render();
            setTimeout(() => {
              const scrollEl = div.querySelector('#story-scroll');
              if (scrollEl) scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: 'smooth' });
            }, 300);
          }
        }, 1800);
      });
    });

    // Animate Pip
    if (pipStopFn) pipStopFn();
    const pipCanvas = div.querySelector('.story-pip-canvas');
    if (pipCanvas) {
      pipStopFn = animatePipCanvas(pipCanvas, quizState.mood);
    }
  }

  app.appendChild(div);
  render();

  return () => { if (pipStopFn) pipStopFn(); tts.stop(); };
}

// ───────────────────────────────────────
// RESULTS SCREEN
// ───────────────────────────────────────

function showResults({ story, starsEarned }) {
  const div = document.createElement('div');
  div.className = 'screen results-screen active';
  div.style.background = `linear-gradient(180deg, ${story.gradient[0]}, ${story.gradient[1]}55, ${story.gradient[2]})`;

  const emoji = starsEarned === 3 ? '🏆' : starsEarned === 2 ? '🎉' : starsEarned === 1 ? '👍' : '💪';
  const msg = starsEarned === 3 ? "PERFECT! You're a genius! 🧠✨"
    : starsEarned === 2 ? "Great job! Almost perfect! 🌟"
    : starsEarned === 1 ? "Good try! Keep reading! 📚"
    : "Don't worry! Try again! 💪";

  const starsHTML = [0, 1, 2].map(i =>
    `<div class="results-star ${i < starsEarned ? 'earned' : 'empty'}">${i < starsEarned ? '⭐' : '☆'}</div>`
  ).join('');

  const hasNext = story.id + 1 < STORIES.length;

  div.innerHTML = `
    <div class="results-emoji">${emoji}</div>
    <div class="results-title">Story Complete!</div>
    <div class="results-story-name">${story.title}</div>
    <div class="results-stars">${starsHTML}</div>
    <div class="results-message">${msg}</div>
    <div class="results-score">${starsEarned}/3 questions correct</div>
    <div class="results-buttons">
      <button class="results-btn home-btn" id="res-home">🏠 Home</button>
      ${hasNext ? `<button class="results-btn next-btn" id="res-next"
        style="background: linear-gradient(135deg, ${story.themeColor}, ${story.themeLight});
               box-shadow: 0 6px 20px ${story.themeColor}66;">
        Next Story 🚀</button>` : ''}
    </div>
  `;

  app.appendChild(div);

  // Confetti!
  setTimeout(launchConfetti, 400);

  div.querySelector('#res-home').addEventListener('click', () => navigateTo(showHome));
  const nextBtn = div.querySelector('#res-next');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      navigateTo(showStoryDetail, { story: STORIES[story.id + 1] });
    });
  }

  return null;
}

// ───────────────────────────────────────
// LAUNCH APP
// ───────────────────────────────────────

navigateTo(showSplash);
