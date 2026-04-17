const BET_LEVELS = [0.2, 0.5, 1, 2, 5, 10];
const LANE_X = [20, 50, 80];
const LANE_NAMES = ['Left', 'Center', 'Right'];
const MAX_MULTIPLIER = 15000;
const HOT_ROUTE_COST = 5;
const ENDLESS_COST = 100;
const POWER_COST = 80;
const GOD_COST = 1000;
const GOD_HIT_CHANCE = 0.064;
const HOT_START_LIVES = 3;
const AUTO_BATCHES = [5, 10, 20, 50, 100];
const STORAGE = {
  stats: 'neon-pursuit-v2-stats',
  tutorial: 'neon-pursuit-v2-tutorial-dismissed',
  sound: 'neon-pursuit-sound-enabled',
  music: 'neon-pursuit-music-level',
  sfx: 'neon-pursuit-sfx-level',
};

// Asset paths are intentionally centralized so art/audio swaps are one-line changes.
const AUDIO_PATHS = {
  music: {
    base: './assets/audio/music/base-loop.wav',
    bonus: './assets/audio/music/free-loop.wav',
  },
  sfx: {
    tap: './assets/audio/sfx/button-click.wav',
    run: './assets/audio/sfx/reel-spin.wav',
    stop: './assets/audio/sfx/reel-stop.wav',
    win: './assets/audio/sfx/win-burst.wav',
    bigWin: './assets/audio/sfx/big-win.wav',
    collect: './assets/audio/sfx/power-collect.wav',
    dash: './assets/audio/sfx/wild-dash.wav',
    gate: './assets/audio/sfx/scatter-trigger.wav',
    speed: './assets/audio/sfx/multiplier-rise.wav',
    hazard: './assets/audio/sfx/near-miss.wav',
  },
};

const SPEEDS = {
  slow: { label: 'Slow', cost: 1, runMult: 1, travelMs: 1680, spawnMs: 270, musicRate: 1, musicVolume: 0.16, count: 5 },
  turbo: { label: 'Turbo', cost: 1, runMult: 1.05, travelMs: 1280, spawnMs: 220, musicRate: 1.06, musicVolume: 0.2, count: 6 },
  super: { label: 'Super', cost: 1, runMult: 1.1, travelMs: 980, spawnMs: 178, musicRate: 1.12, musicVolume: 0.24, count: 7 },
};

const PAYTABLE = {
  coin: {
    label: 'Coin',
    asset: 'orb',
    tier: 'low',
    multiplier: 0.5,
    weights: { slow: 52, turbo: 42, super: 34, hot: 26, endless: 24 },
  },
  chip: {
    label: 'Chip',
    asset: 'chip',
    tier: 'low',
    multiplier: 1,
    weights: { slow: 27, turbo: 24, super: 20, hot: 18, endless: 18 },
  },
  diamond: {
    label: 'Diamond',
    asset: 'key',
    tier: 'medium',
    multiplier: 2,
    weights: { slow: 9, turbo: 12, super: 14, hot: 16, endless: 18 },
  },
  crate: {
    label: 'Crate',
    asset: 'crate',
    tier: 'medium',
    multiplier: 3,
    weights: { slow: 4, turbo: 7, super: 10, hot: 13, endless: 14 },
  },
  boost: {
    label: 'Boost',
    asset: 'booster',
    tier: 'medium',
    multiplier: 4,
    weights: { slow: 3, turbo: 5.5, super: 8, hot: 12, endless: 11 },
    sound: 'speed',
  },
  shield: {
    label: 'Shield',
    asset: 'shield',
    tier: 'medium',
    multiplier: 1.5,
    weights: { slow: 1.2, turbo: 2, super: 3.5, hot: 8, endless: 2.8 },
    sound: 'collect',
  },
  turbo: {
    label: 'Turbo',
    asset: 'hoverboard',
    tier: 'medium',
    multiplier: 2,
    weights: { slow: 2, turbo: 3.5, super: 5, hot: 5, endless: 6 },
    speedBoost: 0.08,
    sound: 'speed',
  },
  super: {
    label: 'Super',
    asset: 'jetpack',
    tier: 'medium',
    multiplier: 3,
    weights: { slow: 0.3, turbo: 0.9, super: 1.8, hot: 2.4, endless: 2.2 },
    altitude: 'air',
    speedBoost: 0.14,
    sound: 'speed',
  },
  wild: {
    label: 'Wild',
    asset: 'wild',
    tier: 'high',
    multiplier: 8,
    weights: { slow: 0.25, turbo: 0.8, super: 1.8, hot: 4.8, endless: 3.4 },
    sound: 'dash',
  },
  portal: {
    label: 'Portal',
    asset: 'scatter',
    tier: 'high',
    multiplier: 12,
    weights: { slow: 0.16, turbo: 0.55, super: 1.4, hot: 3.5, endless: 4.2 },
    sound: 'gate',
  },
  magnet: {
    label: 'Magnet',
    asset: 'magnet',
    tier: 'high',
    multiplier: 5,
    weights: { slow: 0, turbo: 0, super: 0, hot: 2.6, endless: 0.8 },
    magnet: true,
    sound: 'gate',
  },
  wipeout: {
    label: 'Wipeout',
    asset: 'wipeout',
    tier: 'hazard',
    multiplier: 0,
    weights: { slow: 0, turbo: 0, super: 0, hot: 2.2, endless: 0 },
    clearance: 'jump',
    wipeHotBank: true,
  },
  train: {
    label: 'Barrier',
    asset: 'train',
    tier: 'hazard',
    multiplier: 0,
    weights: { slow: 8, turbo: 8, super: 8.5, hot: 8, endless: 5 },
    clearance: 'jump',
  },
  drone: {
    label: 'Drone',
    asset: 'drone',
    tier: 'hazard',
    multiplier: 0,
    weights: { slow: 8, turbo: 8, super: 8.5, hot: 8, endless: 5 },
    clearance: 'slide',
  },
  max: {
    label: 'MAX',
    asset: 'max',
    tier: 'max',
    multiplier: MAX_MULTIPLIER,
    weights: { slow: 0.001, turbo: 0.004, super: 0.012, hot: 0.018, endless: 0.006 },
    altitude: 'air',
    sound: 'bigWin',
  },
};

const state = {
  balance: 500,
  betIndex: 2,
  lane: 1,
  speed: 'slow',
  mode: 'base',
  running: false,
  action: 'run',
  actionUntil: 0,
  run: null,
  bonusLives: 0,
  hotBank: 0,
  hotBet: 0,
  hotMaxHit: false,
  endlessRuns: 0,
  autoRemaining: 0,
  autoBatch: 5,
  lastWin: 0,
  runSpeedBoost: 0,
  soundEnabled: localStorage.getItem(STORAGE.sound) !== '0',
  musicLevel: clamp(Number(localStorage.getItem(STORAGE.music) ?? 0.38), 0, 1),
  sfxLevel: clamp(Number(localStorage.getItem(STORAGE.sfx) ?? 0.52), 0, 1),
  tutorialDismissed: localStorage.getItem(STORAGE.tutorial) === '1',
  stats: loadStats(),
};

const AUDIO_MOOD = {
  collectStreak: 0,
  lastCollectAt: 0,
};

const elements = {
  splashScreen: byId('splashScreen'),
  startGameButton: byId('startGameButton'),
  splashRulesButton: byId('splashRulesButton'),
  tutorialOverlay: byId('tutorialOverlay'),
  closeTutorialButton: byId('closeTutorialButton'),
  runnerViewport: byId('runnerViewport'),
  symbolStage: byId('symbolStage'),
  runnerAvatar: byId('runnerAvatar'),
  collectorValue: byId('collectorValue'),
  fxCanvas: byId('fxCanvas'),
  balanceValue: byId('balanceValue'),
  betValue: byId('betValue'),
  betLargeValue: byId('betLargeValue'),
  lastWinValue: byId('lastWinValue'),
  biggestWinValue: byId('biggestWinValue'),
  modeEyebrow: byId('modeEyebrow'),
  modeHeadline: byId('modeHeadline'),
  modeText: byId('modeText'),
  bonusLives: byId('bonusLives'),
  bonusLivesValue: byId('bonusLivesValue'),
  comboBadge: byId('comboBadge'),
  pickupText: byId('pickupText'),
  runStatusText: byId('runStatusText'),
  runCollectValue: byId('runCollectValue'),
  progressFill: byId('progressFill'),
  statsRunsValue: byId('statsRunsValue'),
  statsRtpValue: byId('statsRtpValue'),
  laneLeftButton: byId('laneLeftButton'),
  laneCenterButton: byId('laneCenterButton'),
  laneRightButton: byId('laneRightButton'),
  runButton: byId('runButton'),
  jumpButton: byId('jumpButton'),
  slideButton: byId('slideButton'),
  autoRunButton: byId('autoRunButton'),
  autoRunDialog: byId('autoRunDialog'),
  closeAutoRunButton: byId('closeAutoRunButton'),
  betDownButton: byId('betDownButton'),
  betUpButton: byId('betUpButton'),
  speedSlowButton: byId('speedSlowButton'),
  speedTurboButton: byId('speedTurboButton'),
  speedSuperButton: byId('speedSuperButton'),
  openFeatureBuyButton: byId('openFeatureBuyButton'),
  featureBuyDialog: byId('featureBuyDialog'),
  closeFeatureBuyButton: byId('closeFeatureBuyButton'),
  featureBetDownButton: byId('featureBetDownButton'),
  featureBetValue: byId('featureBetValue'),
  featureBetUpButton: byId('featureBetUpButton'),
  buyHotButton: byId('buyHotButton'),
  buyHotCost: byId('buyHotCost'),
  buyEndlessButton: byId('buyEndlessButton'),
  buyEndlessCost: byId('buyEndlessCost'),
  buyPowerButton: byId('buyPowerButton'),
  buyPowerCost: byId('buyPowerCost'),
  buyGodButton: byId('buyGodButton'),
  buyGodCost: byId('buyGodCost'),
  soundToggleButton: byId('soundToggleButton'),
  musicVolumeInput: byId('musicVolumeInput'),
  sfxVolumeInput: byId('sfxVolumeInput'),
  eventFeed: byId('eventFeed'),
  openPaytableButton: byId('openPaytableButton'),
  resetStatsButton: byId('resetStatsButton'),
  paytableDialog: byId('paytableDialog'),
  closePaytableButton: byId('closePaytableButton'),
  paytableContent: byId('paytableContent'),
  winPopup: byId('winPopup'),
  winTierLabel: byId('winTierLabel'),
  winPopupValue: byId('winPopupValue'),
  hazardBanner: byId('hazardBanner'),
};

const audio = createAudioBank();
let runRaf = 0;
let fxRaf = 0;
let particles = [];
let pointerStart = null;

function byId(id) {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Missing Neon Pursuit node: ${id}`);
  }
  return element;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function money(value) {
  return Number(value).toFixed(2);
}

function multiplier(value) {
  if (value >= 1000) return `${Math.round(value)}x`;
  return `${Number(value).toFixed(value % 1 === 0 ? 0 : 1)}x`;
}

function getBet() {
  return BET_LEVELS[state.betIndex];
}

function loadStats() {
  const fallback = { runs: 0, wagered: 0, returned: 0, biggestWin: 0, maxHits: 0 };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(STORAGE.stats) || '{}') };
  } catch {
    return fallback;
  }
}

function saveStats() {
  localStorage.setItem(STORAGE.stats, JSON.stringify(state.stats));
}

function createAudio(src, options = {}) {
  if (typeof Audio === 'undefined') return null;
  const node = new Audio(src);
  node.preload = 'auto';
  node.loop = options.loop === true;
  node.volume = options.volume ?? 1;
  return node;
}

function createAudioBank() {
  if (typeof Audio === 'undefined') return { music: null, sfx: null };
  return {
    music: {
      base: createAudio(AUDIO_PATHS.music.base, { loop: true, volume: 0.14 }),
      bonus: createAudio(AUDIO_PATHS.music.bonus, { loop: true, volume: 0.18 }),
    },
    sfx: Object.fromEntries(Object.entries(AUDIO_PATHS.sfx).map(([name, path]) => [name, createAudio(path)])),
  };
}

function primeAudio() {
  if (!state.soundEnabled || !audio.music) return;
  updateMusic();
}

function playSound(name, options = {}) {
  if (!state.soundEnabled || !audio.sfx?.[name]) return;
  const node = audio.sfx[name].cloneNode();
  const mixTrim = {
    tap: 0.62,
    run: 0.48,
    stop: 0.52,
    win: 0.58,
    bigWin: 0.62,
    collect: 0.5,
    dash: 0.5,
    gate: 0.54,
    speed: 0.42,
    hazard: 0.5,
  };
  node.volume = clamp((options.volume ?? 0.7) * (mixTrim[name] ?? 0.55) * state.sfxLevel, 0, 0.72);
  node.playbackRate = clamp(options.rate ?? 1, 0.72, 1.42);
  node.play().catch(() => {});
}

function playLayeredSound(sequence) {
  sequence.forEach((entry) => {
    window.setTimeout(() => playSound(entry.name, entry), entry.delay || 0);
  });
}

function playCollectSound(item) {
  const now = performance.now();
  AUDIO_MOOD.collectStreak = now - AUDIO_MOOD.lastCollectAt < 900 ? AUDIO_MOOD.collectStreak + 1 : 1;
  AUDIO_MOOD.lastCollectAt = now;
  const rateLift = Math.min(0.26, AUDIO_MOOD.collectStreak * 0.035);

  if (item.tier === 'max') {
    playLayeredSound([
      { name: 'collect', volume: 0.44, rate: 0.92 },
      { name: 'gate', volume: 0.58, rate: 0.88, delay: 55 },
      { name: 'bigWin', volume: 0.82, rate: 0.9, delay: 150 },
    ]);
    updateMusic();
    return;
  }

  if (item.tier === 'high') {
    playLayeredSound([
      { name: item.sound || 'dash', volume: 0.46, rate: 1 + rateLift },
      { name: 'collect', volume: 0.18, rate: 1.1 + rateLift, delay: 55 },
    ]);
  } else if (item.speedBoost || item.sound === 'speed') {
    playLayeredSound([
      { name: 'speed', volume: 0.34, rate: 1.1 + rateLift },
      { name: 'collect', volume: 0.16, rate: 1.14 + rateLift, delay: 45 },
    ]);
  } else {
    playSound('collect', { rate: 0.98 + rateLift, volume: 0.36 });
  }

  updateMusic();
}

function playWinSound(tier) {
  if (tier === 'MAX WIN') {
    playLayeredSound([
      { name: 'dash', volume: 0.48, rate: 0.82 },
      { name: 'gate', volume: 0.54, rate: 0.92, delay: 70 },
      { name: 'bigWin', volume: 0.82, rate: 0.9, delay: 160 },
      { name: 'win', volume: 0.52, rate: 1.02, delay: 330 },
    ]);
    return;
  }

  if (tier === 'Epic Win' || tier === 'Mega Win') {
    playLayeredSound([
      { name: 'win', volume: 0.52, rate: 0.98 },
      { name: 'bigWin', volume: tier === 'Epic Win' ? 0.64 : 0.54, rate: tier === 'Epic Win' ? 0.94 : 1, delay: 120 },
      { name: 'speed', volume: 0.18, rate: 1.28, delay: 250 },
    ]);
    return;
  }

  if (tier === 'Big Win') {
    playLayeredSound([
      { name: 'win', volume: 0.44, rate: 1 },
      { name: 'collect', volume: 0.16, rate: 1.16, delay: 95 },
    ]);
    return;
  }

  playSound('win', { volume: 0.34, rate: 1.02 });
}

function updateMusic() {
  if (!state.soundEnabled || !audio.music) {
    audio.music?.base.pause();
    audio.music?.bonus.pause();
    return;
  }

  const bonusMode = state.mode === 'hot' || state.mode === 'endless' || state.mode === 'power' || state.mode === 'god';
  const target = bonusMode ? audio.music.bonus : audio.music.base;
  const other = bonusMode ? audio.music.base : audio.music.bonus;
  const speed = SPEEDS[state.speed];
  other.pause();
  const runLift = state.running ? 1.05 : 1;
  const streakLift = Math.min(0.035, AUDIO_MOOD.collectStreak * 0.006);
  target.volume = clamp(speed.musicVolume * state.musicLevel * (bonusMode ? 1.08 : 1) * runLift + streakLift, 0, 0.46);
  target.playbackRate = speed.musicRate * (state.mode === 'hot' ? 1.03 : 1) * (state.running ? 1.008 : 1);
  target.play().catch(() => {});
}

function setMode(mode) {
  state.mode = mode;
  document.body.classList.remove('mode-base', 'mode-hot', 'mode-endless', 'mode-power', 'mode-god');
  document.body.classList.add(`mode-${mode}`);
  updateMusic();
}

function setSpeed(speed) {
  state.speed = speed;
  document.body.classList.remove('speed-slow', 'speed-turbo', 'speed-super');
  document.body.classList.add(`speed-${speed}`);
  updateMusic();
  updateUi();
}

function setLane(lane) {
  state.lane = clamp(lane, 0, 2);
  document.documentElement.style.setProperty('--runner-x', `${LANE_X[state.lane]}%`);
  pulseViewport('lane-switch', 160);
  updateUi();
}

function triggerAction(action) {
  if (action !== 'jump' && action !== 'slide') return;
  state.action = action;
  state.actionUntil = performance.now() + (action === 'jump' ? 700 : 540);
  elements.runnerAvatar.classList.toggle('is-jumping', action === 'jump');
  elements.runnerAvatar.classList.toggle('is-sliding', action === 'slide');
  elements.jumpButton.classList.toggle('is-active', action === 'jump');
  elements.slideButton.classList.toggle('is-active', action === 'slide');
  playLayeredSound([
    { name: 'tap', rate: action === 'jump' ? 1.08 : 0.9, volume: 0.3 },
    { name: 'speed', rate: action === 'jump' ? 1.28 : 0.78, volume: 0.08, delay: 30 },
  ]);
}

function clearActionIfExpired(now) {
  if (state.action !== 'run' && now >= state.actionUntil) {
    state.action = 'run';
    state.actionUntil = 0;
    elements.runnerAvatar.classList.remove('is-jumping', 'is-sliding');
    elements.jumpButton.classList.remove('is-active');
    elements.slideButton.classList.remove('is-active');
  }
}

function spend(amount, label) {
  if (state.balance < amount) {
    addFeed(`Need ${money(amount)} for ${label}.`, 'No balance');
    playSound('hazard', { volume: 0.28, rate: 0.82 });
    return false;
  }
  state.balance -= amount;
  state.stats.wagered += amount;
  saveStats();
  return true;
}

function weightedPick(profile) {
  const entries = Object.entries(PAYTABLE).map(([id, item]) => [id, item.weights[profile] ?? item.weights.slow ?? 0]);
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = Math.random() * total;
  for (const [id, weight] of entries) {
    roll -= weight;
    if (roll <= 0) return id;
  }
  return entries[0][0];
}

function weightedPickByTier(profile, predicate) {
  const entries = Object.entries(PAYTABLE)
    .filter(([, item]) => predicate(item))
    .map(([id, item]) => [id, item.weights[profile] ?? item.weights.slow ?? 0])
    .filter(([, weight]) => weight > 0);
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = Math.random() * total;
  for (const [id, weight] of entries) {
    roll -= weight;
    if (roll <= 0) return id;
  }
  return entries[0]?.[0] || 'coin';
}

function getProfile() {
  if (state.mode === 'hot') return 'hot';
  if (state.mode === 'endless') return 'endless';
  return state.speed;
}

function createRunPlan() {
  const profile = getProfile();
  const speed = SPEEDS[state.speed];
  const groupCount = Math.max(4, Math.ceil((speed.count + (state.mode === 'hot' ? 2 : 0)) * 0.78));
  const spawnSpacing = state.mode === 'hot' ? 2.18 : state.mode === 'endless' ? 2.28 : 2.42;
  let lane = state.lane;
  const objects = [];

  for (let group = 0; group < groupCount; group += 1) {
    if (Math.random() < 0.56) lane = Math.floor(Math.random() * 3);
    const laneSet = new Set([lane]);
    const clusterSizeRoll = Math.random();
    const clusterSize = clusterSizeRoll > 0.86 ? 3 : clusterSizeRoll > 0.48 ? 2 : 1;
    while (laneSet.size < clusterSize) laneSet.add(Math.floor(Math.random() * 3));
    const lanes = [...laneSet].sort((a, b) => a - b);
    const groupSpawnAt = group * speed.spawnMs * spawnSpacing;

    lanes.forEach((clusterLane, laneIndex) => {
      const isPrimaryLane = clusterLane === lane;
      const canBuild = group > 0 && Math.random() < (state.mode === 'hot' ? 0.54 : 0.38);
      let id = canBuild
        ? weightedPickByTier(profile, (item) => item.tier !== 'hazard' && item.tier !== 'max')
        : weightedPick(profile);

      // God-mode behavior lives here now: Super/Hot routes can very rarely inject MAX.
      const maxChance = isPrimaryLane
        ? state.speed === 'super' ? 0.00018 : state.mode === 'hot' ? 0.00024 : 0.00004
        : 0;
      if (Math.random() < maxChance) id = 'max';

      objects.push({
        id: `run-${Date.now()}-${group}-${laneIndex}`,
        symbolId: id,
        plannedSymbolId: id,
        lane: clusterLane,
        group,
        spawnAt: groupSpawnAt + laneIndex * 92,
        buildState: canBuild ? 'building' : 'ready',
        buildAt: 0.34 + Math.random() * 0.1,
        buildFailChance: canBuild ? state.mode === 'hot' ? 0.24 : 0.18 : 0,
        progress: 0,
        resolved: false,
        collected: false,
        missed: false,
      });
    });
  }

  if (!objects.some((object) => PAYTABLE[object.symbolId].tier !== 'hazard')) {
    objects[Math.floor(objects.length / 2)].symbolId = 'coin';
    objects[Math.floor(objects.length / 2)].plannedSymbolId = 'coin';
    objects[Math.floor(objects.length / 2)].buildState = 'ready';
  }

  return objects;
}

function startRun(source = 'run') {
  if (state.running) return;
  primeAudio();

  if (source === 'auto' && state.speed !== 'turbo') {
    setSpeed('turbo');
  }

  const bet = getBet();
  const freeRun = state.mode === 'endless' && state.endlessRuns > 0;
  if (!freeRun && !spend(bet, 'run')) {
    updateUi();
    return;
  }

  state.running = true;
  state.lastWin = 0;
  state.runSpeedBoost = 0;
  state.run = {
    startedAt: performance.now(),
    bet,
    freeRun,
    objects: createRunPlan(),
    symbolNodes: new Map(),
    collected: [],
    highStreak: 0,
    highCount: 0,
    multiplier: 0,
    collectedValue: 0,
    hitHazard: false,
    lifeLostThisRun: false,
    maxHit: false,
    hotWiped: false,
    magnetUntil: 0,
    source,
  };

  elements.symbolStage.innerHTML = '';
  elements.progressFill.style.setProperty('--progress', '0');
  updateCollectorDisplay(true);
  elements.runnerViewport.focus({ preventScroll: true });
  addFeed(freeRun ? 'Free Turbo lane started.' : `${LANE_NAMES[state.lane]} run started.`, 'Run');
  playLayeredSound([
    { name: 'run', rate: state.speed === 'super' ? 1.14 : state.speed === 'turbo' ? 1.06 : 1, volume: 0.34 },
    { name: 'speed', rate: state.speed === 'super' ? 1.32 : state.speed === 'turbo' ? 1.14 : 0.98, volume: state.speed === 'slow' ? 0.05 : 0.1, delay: 80 },
  ]);
  updateUi();
  updateMusic();
  cancelAnimationFrame(runRaf);
  runRaf = requestAnimationFrame(tickRun);
}

function tickRun(now) {
  if (!state.running || !state.run) return;
  clearActionIfExpired(now);

  const speed = SPEEDS[state.speed];
  const travelMs = speed.travelMs / (1 + state.runSpeedBoost);
  let active = false;

  for (const object of state.run.objects) {
    const age = now - state.run.startedAt - object.spawnAt;
    object.progress = clamp(age / travelMs, 0, 1.24);
    if (age >= 0 && object.progress < 1.18) active = true;
    updateBuildObject(object);
    if (!object.resolved && object.progress >= 0.84) resolveObject(object);
  }

  renderSymbols();
  const furthest = Math.max(0, ...state.run.objects.map((object) => object.progress));
  elements.progressFill.style.setProperty('--progress', String(clamp(furthest / 1.16, 0, 1)));

  if (state.run.objects.every((object) => object.resolved && object.progress >= 1.12) || !active) {
    finishRun();
    return;
  }

  runRaf = requestAnimationFrame(tickRun);
}

function updateBuildObject(object) {
  if (object.buildState !== 'building' || object.progress < object.buildAt) return;
  const failed = Math.random() < object.buildFailChance;
  object.buildState = failed ? 'failed' : 'built';
  if (failed) {
    object.symbolId = state.mode === 'hot' && Math.random() < 0.18 ? 'wipeout' : Math.random() < 0.5 ? 'train' : 'drone';
    object.buildFailed = true;
    playSound('stop', { volume: 0.16, rate: 0.88 });
    return;
  }

  object.symbolId = object.plannedSymbolId;
  object.buildBuilt = true;
  playSound('collect', { volume: 0.12, rate: 1.16 });
}

function resolveObject(object) {
  if (!state.run) return;
  const item = PAYTABLE[object.symbolId];
  object.resolved = true;

  const magnetActive = state.mode === 'hot' && state.run.magnetUntil > performance.now();
  if (object.lane !== state.lane && !magnetActive) {
    object.missed = true;
    return;
  }

  if (item.tier === 'hazard') {
    const cleared = item.clearance === state.action;
    if (!cleared) {
      object.collected = true;
      state.run.hitHazard = true;
      updateCollectorDisplay(true);
      if (state.mode === 'hot' && item.wipeHotBank) {
        wipeHotBank(item.label);
      }
      showHazard();
      addFeed(`${item.label} hit. Run pays 0.`, 'Hazard');
      playLayeredSound([
        { name: 'hazard', volume: 0.54, rate: 0.88 },
        { name: 'stop', volume: 0.2, rate: 0.78, delay: 65 },
      ]);
      return;
    }
    object.missed = true;
    addFeed(`${item.label} cleared.`, 'Dodge');
    playLayeredSound([
      { name: 'tap', rate: 1.12, volume: 0.22 },
      { name: 'speed', rate: 1.28, volume: 0.08, delay: 40 },
    ]);
    return;
  }

  if (item.altitude === 'air' && state.action !== 'jump') {
    object.missed = true;
    addFeed(`Jump missed ${item.label}.`, 'Miss');
    return;
  }

  collectObject(object, item);
}

function collectObject(object, item, viaMagnet = false) {
  if (!state.run || object.collected) return;
  object.resolved = true;
  object.collected = true;
  object.morphing = item.tier === 'high' || item.tier === 'max' || object.symbolId === 'turbo';
  state.run.collected.push(item);
  state.run.multiplier += item.multiplier;
  state.run.collectedValue = state.run.bet * state.run.multiplier;
  state.run.maxHit = item.tier === 'max' || state.run.maxHit;
  if (state.mode === 'hot' && item.tier === 'max') state.hotMaxHit = true;

  if (item.tier === 'high' || item.tier === 'max') {
    state.run.highStreak += 1;
    state.run.highCount += 1;
  } else {
    state.run.highStreak = 0;
  }

  if (state.mode === 'hot' && item.magnet && !viaMagnet) {
    activateMagnet(object);
  }

  if (state.mode === 'endless' && object.symbolId === 'portal' && Math.random() < 0.35) {
    state.endlessRuns += 1;
    addFeed('Gate extended Endless Run by 1 lane.', 'Extension');
  }

  if (item.speedBoost) state.runSpeedBoost = clamp(state.runSpeedBoost + item.speedBoost, 0, 0.38);
  triggerSymbolSequence(object, item);
  emitCollect(object.lane, item.tier === 'max' ? 34 : item.tier === 'high' ? 18 : 10);
  elements.pickupText.textContent = viaMagnet ? `Magnet: ${item.label}` : item.label;
  updateCollectorDisplay(true);
  playCollectSound(item);
}

function activateMagnet(sourceObject) {
  if (!state.run) return;
  state.run.magnetUntil = performance.now() + 900;
  pulseViewport('magnet-sweep', 720);
  addFeed('Magnet pulled every lane into the runner.', 'Magnet');
  playLayeredSound([
    { name: 'gate', volume: 0.44, rate: 1.14 },
    { name: 'collect', volume: 0.24, rate: 1.28, delay: 80 },
  ]);

  for (const object of state.run.objects) {
    if (object === sourceObject || object.resolved || object.collected || object.missed) continue;
    if (object.progress < 0.68 || object.progress > 0.98) continue;
    const item = PAYTABLE[object.symbolId];
    if (item.tier === 'hazard' || item.wipeHotBank) continue;
    collectObject(object, item, true);
  }
}

function wipeHotBank(reason) {
  if (state.mode !== 'hot' || !state.run) return;
  const lost = state.hotBank;
  state.hotBank = 0;
  state.run.hotWiped = true;
  state.run.collectedValue = 0;
  addFeed(`${reason} wiped the Hot Route bank${lost > 0 ? ` (${money(lost)})` : ''}.`, 'Wipeout');
  playLayeredSound([
    { name: 'hazard', volume: 0.58, rate: 0.78 },
    { name: 'stop', volume: 0.24, rate: 0.72, delay: 80 },
  ]);
}

function finishRun() {
  cancelAnimationFrame(runRaf);
  state.running = false;

  const result = state.run;
  if (!result) return;

  if (result.freeRun) state.endlessRuns = Math.max(0, state.endlessRuns - 1);

  let totalMultiplier = result.hitHazard ? 0 : result.multiplier * SPEEDS[state.speed].runMult;
  let comboMultiplier = 1;
  if (!result.hitHazard && result.highCount >= 4) comboMultiplier = 3;
  else if (!result.hitHazard && result.highCount >= 3) comboMultiplier = 2;
  totalMultiplier *= comboMultiplier;

  if (result.maxHit && !result.hitHazard) totalMultiplier = MAX_MULTIPLIER;
  totalMultiplier = clamp(totalMultiplier, 0, MAX_MULTIPLIER);

  const win = totalMultiplier > 0 ? result.bet * totalMultiplier : 0;
  state.lastWin = win;
  state.stats.runs += 1;

  if (state.mode === 'hot') {
    const maxHotBank = (state.hotBet || result.bet) * MAX_MULTIPLIER;
    state.hotBank = clamp(state.hotBank + win, 0, maxHotBank);
    if (win > 0) addFeed(`Hot Route banked ${money(win)}. Pending: ${money(state.hotBank)}.`, 'Bank');
    consumeHotRouteLife();
  } else {
    state.balance += win;
    state.stats.returned += win;
    if (win > state.stats.biggestWin) state.stats.biggestWin = win;
    if (result.maxHit && win > 0) state.stats.maxHits += 1;
  }
  saveStats();

  if (comboMultiplier > 1) showCombo(comboMultiplier);
  if (win > 0) showWin(win, totalMultiplier);
  else addFeed('Full loss. No catch paid.', 'Loss');

  if (state.mode === 'hot' && state.bonusLives <= 0) {
    settleHotRoute();
    setMode(state.endlessRuns > 0 ? 'endless' : 'base');
  }

  if (state.mode === 'endless' && state.endlessRuns <= 0) {
    addFeed('Endless Run ended.', 'Bonus');
    setMode('base');
    setSpeed('slow');
  }

  elements.symbolStage.innerHTML = '';
  result.symbolNodes?.clear();
  state.run = null;
  updateCollectorDisplay(false);
  updateUi();
  updateMusic();
  scheduleAutoRun();
}

function consumeHotRouteLife() {
  if (state.mode !== 'hot') return;
  const before = state.bonusLives;
  state.bonusLives = Math.max(0, state.bonusLives - 1);
  if (state.bonusLives !== before) {
    addFeed(`Hot Route spin used. ${state.bonusLives} remaining.`, 'Spins');
    playSound('stop', { volume: 0.12, rate: 0.86 });
  }
}

function settleHotRoute() {
  const payout = clamp(state.hotBank, 0, (state.hotBet || getBet()) * MAX_MULTIPLIER);
  state.balance += payout;
  state.stats.returned += payout;
  if (payout > state.stats.biggestWin) state.stats.biggestWin = payout;
  if (state.hotMaxHit && payout > 0) state.stats.maxHits += 1;
  state.lastWin = payout;
  saveStats();

  if (payout > 0) {
    const totalMultiplier = payout / (state.hotBet || getBet());
    addFeed(`Hot Route ended and paid ${money(payout)}.`, 'Bonus');
    showWin(payout, totalMultiplier);
  } else {
    addFeed('Hot Route ended with no banked payout.', 'Bonus');
  }

  state.hotBank = 0;
  state.hotBet = 0;
  state.hotMaxHit = false;
  state.bonusLives = 0;
}

function renderSymbols() {
  if (!state.run) return;
  const visibleIds = new Set();

  for (const object of state.run.objects) {
    if (object.progress <= 0 || object.progress >= 1.18) continue;
    visibleIds.add(object.id);
    const item = PAYTABLE[object.symbolId];
    const y = 8 + object.progress * 82;
    const scale = 0.54 + object.progress * 0.85;
    const size = 46 + object.progress * 46;

    let node = state.run.symbolNodes.get(object.id);
    if (!node) {
      node = createSymbolNode(object, item);
      state.run.symbolNodes.set(object.id, node);
      elements.symbolStage.appendChild(node.root);
    }

    node.root.style.setProperty('--x', `${LANE_X[object.lane]}%`);
    node.root.style.setProperty('--y', `${y}%`);
    node.root.style.setProperty('--scale', String(scale));
    node.root.style.setProperty('--size', `${size}px`);

    updateSymbolNode(node, object, item);
  }

  for (const [id, node] of state.run.symbolNodes) {
    if (visibleIds.has(id)) continue;
    node.root.remove();
    state.run.symbolNodes.delete(id);
  }
}

function createSymbolNode(object, item) {
  const root = document.createElement('div');
  root.dataset.symbol = object.symbolId;
  root.setAttribute('aria-label', item.label);

  const rings = document.createElement('span');
  rings.className = 'build-rings';
  rings.setAttribute('aria-hidden', 'true');

  const img = document.createElement('img');
  img.alt = '';

  const value = document.createElement('span');
  value.className = 'symbol-value';

  root.append(rings, img, value);
  return { root, rings, img, value, className: '', symbolId: '', valueText: '', ringsVisible: null };
}

function updateSymbolNode(node, object, item) {
  const classes = [
      'symbol',
      object.lane === state.lane ? 'is-target' : '',
      item.altitude === 'air' ? 'is-air' : '',
      item.tier === 'hazard' ? 'is-hazard' : '',
      item.tier === 'high' || item.tier === 'max' ? 'is-high' : '',
      `symbol--${object.symbolId}`,
      object.buildState === 'building' ? 'is-building' : '',
      object.buildState === 'built' ? 'is-built' : '',
      object.buildState === 'failed' ? 'is-build-failed' : '',
      object.morphing ? 'is-morphing' : '',
      object.maxSequence ? 'is-max-hit' : '',
      object.collected ? 'is-collected' : '',
      object.missed ? 'is-missed' : '',
    ].filter(Boolean).join(' ');

  if (node.className !== classes) {
    node.root.className = classes;
    node.className = classes;
  }

  if (node.symbolId !== object.symbolId) {
    node.root.dataset.symbol = object.symbolId;
    node.root.setAttribute('aria-label', item.label);
    node.img.src = `./assets/symbols/${item.asset}.svg`;
    node.symbolId = object.symbolId;
  }

  const valueText = object.buildState === 'building' ? 'BUILD' : getSymbolValueLabel(item);
  if (node.valueText !== valueText) {
    node.value.textContent = valueText;
    node.valueText = valueText;
  }

  const ringsVisible = object.buildState === 'building';
  if (node.ringsVisible !== ringsVisible) {
    node.rings.hidden = !ringsVisible;
    node.ringsVisible = ringsVisible;
  }

}

function getSymbolValueLabel(item) {
  if (item.wipeHotBank) {
    return 'WIPE';
  }
  if (item.magnet) {
    return 'ALL LANES';
  }
  if (item.tier === 'hazard') {
    return '$0.00';
  }
  const value = getBet() * item.multiplier;
  if (item.tier === 'max') {
    return `$${money(value)}`;
  }
  return `$${money(value)}`;
}

function showWin(win, totalMultiplier) {
  const tier = getWinTier(totalMultiplier);
  elements.winTierLabel.textContent = tier;
  elements.winPopupValue.textContent = tier === 'MAX WIN' ? '15000x' : money(win);
  elements.winPopup.classList.remove('is-active', 'is-max-win');
  void elements.winPopup.offsetWidth;
  elements.winPopup.classList.toggle('is-max-win', tier === 'MAX WIN');
  elements.winPopup.classList.add('is-active');
  addFeed(`${tier}: ${money(win)} (${multiplier(totalMultiplier)}).`, 'Win');
  emitConfetti(tier === 'MAX WIN' ? 220 : tier === 'Epic Win' ? 110 : tier === 'Mega Win' ? 72 : 38);
  playWinSound(tier);
  if (tier === 'MAX WIN' && !document.body.classList.contains('is-max-sequence')) triggerMaxWinSequence();
  else if (tier !== 'Win') screenShake();
}

function getWinTier(totalMultiplier) {
  if (totalMultiplier >= MAX_MULTIPLIER) return 'MAX WIN';
  if (totalMultiplier >= 250) return 'Epic Win';
  if (totalMultiplier >= 50) return 'Mega Win';
  if (totalMultiplier >= 10) return 'Big Win';
  return 'Win';
}

function showCombo(comboMultiplier) {
  elements.comboBadge.textContent = `Combo x${comboMultiplier}`;
  elements.comboBadge.classList.remove('is-hidden');
  window.setTimeout(() => elements.comboBadge.classList.add('is-hidden'), 950);
}

function showHazard() {
  elements.hazardBanner.classList.remove('is-active');
  void elements.hazardBanner.offsetWidth;
  elements.hazardBanner.classList.add('is-active');
  screenShake();
}

function triggerSymbolSequence(object, item) {
  if (item.tier === 'max') {
    object.maxSequence = true;
    object.morphing = false;
    document.body.classList.add('is-portal-surge');
    triggerMaxWinSequence();
    return;
  }

  if (object.symbolId === 'portal') {
    pulseBodyClass('is-portal-surge', 900);
  }

  if (object.symbolId === 'wild') {
    pulseViewport('wild-trace', 520);
  }

  if (object.symbolId === 'turbo' || object.symbolId === 'super') {
    pulseViewport('speed-boost', 420);
  }
}

function triggerMaxWinSequence() {
  pulseBodyClass('is-max-sequence', 1250);
  pulseBodyClass('is-portal-surge', 1250);
  screenShake();
  emitConfetti(260);
  playLayeredSound([
    { name: 'dash', volume: 0.48, rate: 0.82 },
    { name: 'gate', volume: 0.56, rate: 0.92, delay: 80 },
    { name: 'bigWin', volume: 0.84, rate: 0.9, delay: 170 },
    { name: 'speed', volume: 0.24, rate: 1.36, delay: 330 },
  ]);
}

function pulseBodyClass(className, duration) {
  document.body.classList.remove(className);
  void document.body.offsetWidth;
  document.body.classList.add(className);
  window.setTimeout(() => document.body.classList.remove(className), duration);
}

function pulseViewport(className, duration) {
  elements.runnerViewport.classList.remove(className);
  void elements.runnerViewport.offsetWidth;
  elements.runnerViewport.classList.add(className);
  window.setTimeout(() => elements.runnerViewport.classList.remove(className), duration);
}

function screenShake() {
  document.body.classList.remove('is-shaking');
  void document.body.offsetWidth;
  document.body.classList.add('is-shaking');
  window.setTimeout(() => document.body.classList.remove('is-shaking'), 420);
}

function buyHotRoute() {
  primeAudio();
  const cost = getBet() * HOT_ROUTE_COST;
  if (!spend(cost, 'Hot Route')) {
    updateUi();
    return;
  }
  state.bonusLives = HOT_START_LIVES;
  state.hotBank = 0;
  state.hotBet = getBet();
  state.hotMaxHit = false;
  setMode('hot');
  addFeed('Hot Route armed: 3 feature spins.', 'Buy');
  showCombo(2);
  playSound('bigWin', { volume: 0.48, rate: 1.02 });
  emitConfetti(48);
  closeFeatureBuy();
  updateUi();
}

function buyEndlessRun() {
  primeAudio();
  const cost = getBet() * ENDLESS_COST;
  if (!spend(cost, 'Endless Run')) {
    updateUi();
    return;
  }
  state.endlessRuns = 10;
  setMode('endless');
  setSpeed('turbo');
  addFeed('Endless Run bought: 10 free Turbo lanes.', 'Buy');
  playSound('gate', { volume: 0.5, rate: 1.02 });
  emitConfetti(58);
  closeFeatureBuy();
  updateUi();
}

function buyPowerCollector() {
  primeAudio();
  const cost = getBet() * POWER_COST;
  if (!spend(cost, 'Power-Up Collector')) {
    updateUi();
    return;
  }
  setMode('power');
  const values = Array.from({ length: 9 }, () => weightedPowerValue());
  const totalMultiplier = values.reduce((sum, value) => sum + value, 0);
  const win = getBet() * totalMultiplier;
  state.balance += win;
  state.lastWin = win;
  state.stats.runs += 1;
  state.stats.returned += win;
  if (win > state.stats.biggestWin) state.stats.biggestWin = win;
  saveStats();
  addFeed(`Collector paid ${multiplier(totalMultiplier)}.`, 'Power-Up');
  showWin(win, totalMultiplier);
  closeFeatureBuy();
  window.setTimeout(() => setMode(state.endlessRuns > 0 ? 'endless' : state.bonusLives > 0 ? 'hot' : 'base'), 900);
  updateUi();
}

function buyGodMode() {
  primeAudio();
  const bet = getBet();
  const cost = bet * GOD_COST;
  if (!spend(cost, 'God Mode')) {
    updateUi();
    return;
  }

  state.running = true;
  state.lastWin = 0;
  setMode('god');
  closeFeatureBuy();
  addFeed('God Mode armed: MAX or zero.', 'God Mode');
  elements.modeEyebrow.textContent = 'God Mode';
  elements.modeHeadline.textContent = 'Charging MAX gate';
  elements.modeText.textContent = 'Hold. One outcome. No middle.';
  elements.pickupText.textContent = 'God Mode';
  elements.runStatusText.textContent = 'Building';
  elements.progressFill.style.setProperty('--progress', '0');
  document.body.classList.add('is-god-anticipation');
  pulseBodyClass('is-portal-surge', 2600);
  screenShake();
  playLayeredSound([
    { name: 'gate', volume: 0.48, rate: 0.78 },
    { name: 'speed', volume: 0.18, rate: 0.86, delay: 360 },
    { name: 'dash', volume: 0.36, rate: 0.74, delay: 980 },
    { name: 'speed', volume: 0.24, rate: 1.28, delay: 1680 },
  ]);

  const beats = [
    ['Locking tunnel', 0.2, 420],
    ['Max gate forming', 0.45, 980],
    ['Final pulse', 0.72, 1580],
    ['Reveal', 0.94, 2260],
  ];
  beats.forEach(([text, progress, delay]) => {
    window.setTimeout(() => {
      elements.modeHeadline.textContent = text;
      elements.progressFill.style.setProperty('--progress', String(progress));
      emitConfetti(18);
      playSound('speed', { volume: 0.12, rate: 0.9 + progress * 0.45 });
    }, delay);
  });

  window.setTimeout(() => resolveGodMode(bet), 2860);
  updateUi();
  updateMusic();
}

function resolveGodMode(bet) {
  const hit = Math.random() < GOD_HIT_CHANCE;
  const totalMultiplier = hit ? MAX_MULTIPLIER : 0;
  const win = hit ? bet * MAX_MULTIPLIER : 0;

  document.body.classList.remove('is-god-anticipation');
  state.running = false;
  state.lastWin = win;
  state.stats.runs += 1;
  state.stats.returned += win;
  if (win > state.stats.biggestWin) state.stats.biggestWin = win;
  if (hit) state.stats.maxHits += 1;
  state.balance += win;
  saveStats();

  elements.progressFill.style.setProperty('--progress', '1');
  if (hit) {
    addFeed(`God Mode hit MAX ${multiplier(MAX_MULTIPLIER)}.`, 'God Mode');
    showWin(win, totalMultiplier);
  } else {
    addFeed('God Mode missed. Paid 0.', 'God Mode');
    showGodMiss();
  }

  setMode(state.endlessRuns > 0 ? 'endless' : state.bonusLives > 0 ? 'hot' : 'base');
  updateCollectorDisplay(false);
  updateUi();
  updateMusic();
}

function showGodMiss() {
  elements.hazardBanner.querySelector('strong').textContent = 'No Hit';
  elements.hazardBanner.querySelector('span').textContent = 'God Mode pays 0';
  showHazard();
  window.setTimeout(() => {
    elements.hazardBanner.querySelector('strong').textContent = 'Hit';
    elements.hazardBanner.querySelector('span').textContent = 'Run pays 0';
  }, 900);
}

function weightedPowerValue() {
  const table = [
    [0, 28],
    [1, 24],
    [2, 18],
    [5, 14],
    [10, 9],
    [20, 5],
    [50, 1.2],
  ];
  const total = table.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = Math.random() * total;
  for (const [value, weight] of table) {
    roll -= weight;
    if (roll <= 0) return value;
  }
  return 0;
}

function scheduleAutoRun() {
  if (state.autoRemaining <= 0) return;
  if (state.balance < getBet() && !(state.mode === 'endless' && state.endlessRuns > 0)) {
    state.autoRemaining = 0;
    updateUi();
    return;
  }
  state.autoRemaining -= 1;
  updateUi();
  if (state.autoRemaining >= 0) window.setTimeout(() => startRun('auto'), 520);
}

function toggleAutoRun() {
  if (state.autoRemaining > 0) {
    state.autoRemaining = 0;
    addFeed('Auto-Run stopped.', 'Auto');
    updateUi();
    return;
  }

  if (!state.running && !elements.autoRunDialog.open) elements.autoRunDialog.showModal();
}

function startAutoRun(batch) {
  const runs = AUTO_BATCHES.includes(batch) ? batch : AUTO_BATCHES[0];
  state.autoBatch = runs;
  state.autoRemaining = runs - 1;
  setSpeed('turbo');
  if (elements.autoRunDialog.open) elements.autoRunDialog.close();
  addFeed(`Auto-Run started for ${runs} Turbo runs.`, 'Auto');
  if (!state.running) startRun('auto');
  updateUi();
}

function addFeed(text, label = 'Info') {
  const item = document.createElement('li');
  item.innerHTML = `<strong>${label}</strong> ${text}`;
  elements.eventFeed.prepend(item);
  while (elements.eventFeed.children.length > 8) elements.eventFeed.lastElementChild.remove();
}

function updateUi() {
  const bet = getBet();
  elements.balanceValue.textContent = money(state.balance);
  elements.betValue.textContent = money(bet);
  elements.betLargeValue.textContent = money(bet);
  elements.lastWinValue.textContent = money(state.lastWin);
  elements.biggestWinValue.textContent = money(state.stats.biggestWin);
  elements.statsRunsValue.textContent = `${state.stats.runs} runs`;
  elements.statsRtpValue.textContent = `${state.stats.wagered > 0 ? (state.stats.returned / state.stats.wagered).toFixed(2) : '0.00'}x returned`;
  updateBuyCosts();
  elements.soundToggleButton.textContent = state.soundEnabled ? 'Sound On' : 'Sound Off';
  elements.musicVolumeInput.value = Math.round(state.musicLevel * 100);
  elements.sfxVolumeInput.value = Math.round(state.sfxLevel * 100);
  elements.runButton.querySelector('span').textContent = state.mode === 'endless' && state.endlessRuns > 0 ? 'Free' : '1x Bet';

  elements.laneLeftButton.classList.toggle('is-selected', state.lane === 0);
  elements.laneCenterButton.classList.toggle('is-selected', state.lane === 1);
  elements.laneRightButton.classList.toggle('is-selected', state.lane === 2);
  elements.speedSlowButton.classList.toggle('is-active', state.speed === 'slow');
  elements.speedTurboButton.classList.toggle('is-active', state.speed === 'turbo');
  elements.speedSuperButton.classList.toggle('is-active', state.speed === 'super');
  elements.bonusLives.classList.toggle('is-hidden', state.mode !== 'hot');
  elements.bonusLivesValue.textContent = state.bonusLives;
  elements.autoRunButton.textContent = state.autoRemaining > 0 ? `Stop ${state.autoRemaining + 1}` : 'Auto';

  const locked = state.running;
  const autoLocked = state.autoRemaining > 0;
  elements.betDownButton.disabled = locked || state.betIndex === 0;
  elements.betUpButton.disabled = locked || state.betIndex === BET_LEVELS.length - 1;
  elements.openFeatureBuyButton.disabled = locked;
  elements.buyHotButton.disabled = locked;
  elements.buyEndlessButton.disabled = locked;
  elements.buyPowerButton.disabled = locked;
  elements.buyGodButton.disabled = locked;
  elements.speedSlowButton.disabled = locked || autoLocked || state.mode === 'endless';
  elements.speedTurboButton.disabled = locked || state.mode === 'endless';
  elements.speedSuperButton.disabled = locked || autoLocked || state.mode === 'endless';

  if (state.mode === 'hot') {
    elements.modeEyebrow.textContent = 'Hot Route';
    elements.modeHeadline.textContent = `Spins: ${state.bonusLives} | Bank ${money(state.hotBank)}`;
    elements.modeText.textContent = 'Each Hot Route run uses 1 spin. Train only zeros that run. Bank pays at the end.';
  } else if (state.mode === 'endless') {
    elements.modeEyebrow.textContent = 'Endless Run';
    elements.modeHeadline.textContent = `${state.endlessRuns} free lanes`;
    elements.modeText.textContent = 'Turbo lanes are free. Gates can extend the run.';
  } else if (state.mode === 'power') {
    elements.modeEyebrow.textContent = 'Power-Up';
    elements.modeHeadline.textContent = 'Collector paid';
    elements.modeText.textContent = 'Instant pickup grid resolved.';
  } else if (state.mode === 'god') {
    elements.modeEyebrow.textContent = 'God Mode';
    elements.modeHeadline.textContent = 'MAX or zero';
    elements.modeText.textContent = 'All-or-nothing reveal in progress.';
  } else {
    elements.modeEyebrow.textContent = 'Base Run';
    elements.modeHeadline.textContent = 'Pick a lane. Press RUN.';
    elements.modeText.textContent = 'Decent catches pay. Hazards pay zero.';
  }

  elements.runStatusText.textContent = state.running ? 'Running' : `${LANE_NAMES[state.lane]} ready`;
  if (!state.running) {
    updateCollectorDisplay(false);
  }
}

function updateBuyCosts() {
  const bet = getBet();
  elements.featureBetValue.textContent = money(bet);
  elements.featureBetDownButton.disabled = state.running || state.betIndex === 0;
  elements.featureBetUpButton.disabled = state.running || state.betIndex === BET_LEVELS.length - 1;
  elements.buyHotCost.textContent = `${HOT_ROUTE_COST}x - ${money(bet * HOT_ROUTE_COST)}`;
  elements.buyEndlessCost.textContent = `${ENDLESS_COST}x - ${money(bet * ENDLESS_COST)}`;
  elements.buyPowerCost.textContent = `${POWER_COST}x - ${money(bet * POWER_COST)}`;
  elements.buyGodCost.textContent = `${GOD_COST}x - ${money(bet * GOD_COST)}`;
}

function updateCollectorDisplay(pulse = false) {
  const runValue = state.run && !state.run.hitHazard ? state.run.collectedValue || 0 : 0;
  const value = state.mode === 'hot' ? state.hotBank + runValue : runValue;
  const label = money(value);
  elements.collectorValue.textContent = label;
  elements.runCollectValue.textContent = label;
  elements.runnerAvatar.classList.toggle('is-zeroed', Boolean(state.run?.hitHazard));

  if (pulse) {
    elements.runnerAvatar.classList.remove('is-collecting');
    void elements.runnerAvatar.offsetWidth;
    elements.runnerAvatar.classList.add('is-collecting');
  }
}

function renderPaytable() {
  const rows = Object.entries(PAYTABLE)
    .map(([id, item]) => `
      <div class="pay-row">
        <img src="./assets/symbols/${item.asset}.svg" alt="" />
        <span>${item.label}</span>
        <strong>${id === 'max' ? '15000x' : item.tier === 'hazard' ? 'Loss if hit' : multiplier(item.multiplier)}</strong>
      </div>
    `)
    .join('');

  elements.paytableContent.innerHTML = `
    <section class="pay-section">
      <h3>Core</h3>
      <p>Every paid Left, Center, Right, or RUN action costs the current bet. A hazard hit makes the run pay 0. Endless Run lanes are prepaid by the buy.</p>
      <p>Target return is tuned around a premium slot prototype feel, but this build is not certified math and should be simulated before real-money use.</p>
    </section>
    <section class="pay-section">
      <h3>Bonuses</h3>
      <p>Hot Route costs 5x bet, starts with 3 feature spins, banks wins until all 3 are used, then pays the bank. Train or drone only make that run pay 0. Wipeout can clear the pending bank. Magnet can pull nearby symbols from every lane. Endless Run costs 100x and gives 10 free Turbo lanes. Power-Up costs 80x and resolves an instant collector grid.</p>
    </section>
    <section class="pay-section">
      <h3>Symbols</h3>
      <div class="pay-grid">${rows}</div>
    </section>
  `;
}

function fitCanvas() {
  const rect = elements.runnerViewport.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  elements.fxCanvas.width = Math.max(1, Math.floor(rect.width * scale));
  elements.fxCanvas.height = Math.max(1, Math.floor(rect.height * scale));
  elements.fxCanvas.style.width = `${rect.width}px`;
  elements.fxCanvas.style.height = `${rect.height}px`;
  const ctx = elements.fxCanvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function lanePoint(lane) {
  const rect = elements.runnerViewport.getBoundingClientRect();
  return { x: rect.width * (LANE_X[lane] / 100), y: rect.height * 0.72 };
}

function emitCollect(lane, amount) {
  const point = lanePoint(lane);
  emit(point.x, point.y, amount, ['#63efff', '#ffd45d', '#35f5b4']);
}

function emitConfetti(amount) {
  const rect = elements.runnerViewport.getBoundingClientRect();
  emit(rect.width / 2, rect.height * 0.42, amount, ['#63efff', '#ff54a8', '#ffd45d', '#35f5b4', '#ff9a55'], 1.8);
}

function emit(x, y, amount, colors, spread = 1) {
  for (let index = 0; index < amount; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (1.2 + Math.random() * 4.2) * spread;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - Math.random() * 2,
      life: 520 + Math.random() * 520,
      age: 0,
      size: 2 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
  if (!fxRaf) fxRaf = requestAnimationFrame(tickParticles);
}

function tickParticles(lastNow) {
  const now = performance.now();
  const dt = Math.min(40, now - (tickParticles.last || now));
  tickParticles.last = now;
  const ctx = elements.fxCanvas.getContext('2d');
  const rect = elements.runnerViewport.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);
  particles = particles.filter((particle) => {
    particle.age += dt;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.055 * dt;
    const alpha = Math.max(0, 1 - particle.age / particle.life);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * alpha, 0, Math.PI * 2);
    ctx.fill();
    return alpha > 0;
  });
  ctx.globalAlpha = 1;
  if (particles.length > 0) fxRaf = requestAnimationFrame(tickParticles);
  else fxRaf = 0;
  void lastNow;
}

function bindEvents() {
  elements.startGameButton.addEventListener('click', () => {
    elements.splashScreen.classList.add('is-hidden');
    if (!state.tutorialDismissed) elements.tutorialOverlay.classList.remove('is-hidden');
    primeAudio();
  });
  elements.closeTutorialButton.addEventListener('click', () => {
    state.tutorialDismissed = true;
    localStorage.setItem(STORAGE.tutorial, '1');
    elements.tutorialOverlay.classList.add('is-hidden');
  });
  elements.splashRulesButton.addEventListener('click', openPaytable);
  elements.openPaytableButton.addEventListener('click', openPaytable);
  elements.closePaytableButton.addEventListener('click', () => elements.paytableDialog.close());
  elements.openFeatureBuyButton.addEventListener('click', openFeatureBuy);
  elements.closeFeatureBuyButton.addEventListener('click', closeFeatureBuy);
  elements.closeAutoRunButton.addEventListener('click', () => elements.autoRunDialog.close());
  elements.autoRunDialog.addEventListener('click', (event) => {
    const option = event.target.closest('[data-auto-runs]');
    if (!option) return;
    startAutoRun(Number(option.dataset.autoRuns));
  });
  elements.runButton.addEventListener('click', () => startRun('run'));
  elements.laneLeftButton.addEventListener('click', () => handleLaneButton(0));
  elements.laneCenterButton.addEventListener('click', () => handleLaneButton(1));
  elements.laneRightButton.addEventListener('click', () => handleLaneButton(2));
  elements.jumpButton.addEventListener('click', () => triggerAction('jump'));
  elements.slideButton.addEventListener('click', () => triggerAction('slide'));
  elements.autoRunButton.addEventListener('click', toggleAutoRun);
  elements.betDownButton.addEventListener('click', () => {
    state.betIndex = Math.max(0, state.betIndex - 1);
    updateUi();
  });
  elements.betUpButton.addEventListener('click', () => {
    state.betIndex = Math.min(BET_LEVELS.length - 1, state.betIndex + 1);
    updateUi();
  });
  elements.featureBetDownButton.addEventListener('click', () => {
    state.betIndex = Math.max(0, state.betIndex - 1);
    updateUi();
  });
  elements.featureBetUpButton.addEventListener('click', () => {
    state.betIndex = Math.min(BET_LEVELS.length - 1, state.betIndex + 1);
    updateUi();
  });
  elements.speedSlowButton.addEventListener('click', () => setSpeed('slow'));
  elements.speedTurboButton.addEventListener('click', () => setSpeed('turbo'));
  elements.speedSuperButton.addEventListener('click', () => setSpeed('super'));
  elements.buyHotButton.addEventListener('click', buyHotRoute);
  elements.buyEndlessButton.addEventListener('click', buyEndlessRun);
  elements.buyPowerButton.addEventListener('click', buyPowerCollector);
  elements.buyGodButton.addEventListener('click', buyGodMode);
  elements.soundToggleButton.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    localStorage.setItem(STORAGE.sound, state.soundEnabled ? '1' : '0');
    updateMusic();
    updateUi();
  });
  elements.musicVolumeInput.addEventListener('input', () => {
    state.musicLevel = Number(elements.musicVolumeInput.value) / 100;
    localStorage.setItem(STORAGE.music, String(state.musicLevel));
    updateMusic();
  });
  elements.sfxVolumeInput.addEventListener('input', () => {
    state.sfxLevel = Number(elements.sfxVolumeInput.value) / 100;
    localStorage.setItem(STORAGE.sfx, String(state.sfxLevel));
  });
  elements.resetStatsButton.addEventListener('click', () => {
    state.stats = { runs: 0, wagered: 0, returned: 0, biggestWin: 0, maxHits: 0 };
    saveStats();
    addFeed('Stats reset.', 'Stats');
    updateUi();
  });
  elements.runnerViewport.addEventListener('pointerdown', (event) => {
    pointerStart = { x: event.clientX, y: event.clientY };
  });
  elements.runnerViewport.addEventListener('pointerup', (event) => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 34) setLane(state.lane + (dx > 0 ? 1 : -1));
    else if (dy < -34) triggerAction('jump');
    else if (dy > 34) triggerAction('slide');
    else startRun('tap');
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handleLaneButton(Math.max(0, state.lane - 1));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleLaneButton(Math.min(2, state.lane + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      triggerAction('jump');
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      triggerAction('slide');
    } else if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      startRun('keyboard');
    }
  });
  window.addEventListener('resize', fitCanvas);
}

function handleLaneButton(lane) {
  setLane(lane);
  if (!state.running) startRun('lane');
}

function openPaytable() {
  renderPaytable();
  if (!elements.paytableDialog.open) elements.paytableDialog.showModal();
}

function openFeatureBuy() {
  updateBuyCosts();
  updateUi();
  if (!elements.featureBuyDialog.open) elements.featureBuyDialog.showModal();
}

function closeFeatureBuy() {
  if (elements.featureBuyDialog.open) elements.featureBuyDialog.close();
}

function init() {
  bindEvents();
  fitCanvas();
  setLane(1);
  setSpeed('slow');
  setMode('base');
  renderPaytable();
  addFeed('Ready. Pick a lane or press RUN.', 'Start');
  updateUi();
}

init();
