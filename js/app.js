/**
 * LexiQuest: Little Hero vs. Demon King
 * Main Game Engine & Educineva Mode B Typing RPG Controller
 */

import { educinevaSDK } from './educineva-sdk.js';
import {
  dictionaryManager,
  DIFFICULTY_LEVELS,
  LETTER_STATS
} from './dictionary.js';
import { soundManager } from './audio.js';
import {
  ENEMY_ROSTER,
  HeroSkeletalAnimator,
  MonsterSpriteAnimator
} from './sprites.js';

const GEM_TYPES = [
  { id: 'ruby', name: 'Ruby Fire', icon: '🔴', bonusMult: 0.5 },
  { id: 'emerald', name: 'Emerald Heal', icon: '🟢', healHearts: 1.5 },
  { id: 'sapphire', name: 'Sapphire Freeze', icon: '🔵', freezeTurns: 1 },
  { id: 'garnet', name: 'Garnet Poison', icon: '🟠', poisonTurns: 2 },
  { id: 'diamond', name: 'Diamond Fortune', icon: '⚪', bonusScore: 100 }
];

class LexiQuestGame {
  constructor() {
    // Session & Mode Config
    this.scene = 'extracurricular'; // 'in-class' | 'extracurricular'
    this.selectedLevel = 'Level 1';
    this.timeLimit = 180;
    this.timeRemaining = 180;
    this.timerInterval = null;
    this.isGameRunning = false;
    this.isAnimatingTurn = false;

    // Grid & Word State
    this.tiles = []; // 16 tile objects: { id, index, letter, gem, locked, plague, used }
    this.stagedTiles = []; // Array of tile references currently spelled
    this.hintTileId = null;

    // Combat State
    this.heroMaxHearts = 5;
    this.heroHearts = 5;
    this.powerBuffActive = false;
    this.potions = { heal: 2, power: 1, purify: 1 };

    this.stageIndex = 0;
    this.currentEnemy = null;
    this.enemyMaxHp = 60;
    this.enemyHp = 60;
    this.enemyStatus = { freeze: 0, poison: 0, weak: 0 };

    // Typing Telemetry State (Per-Word & Cumulative)
    this.wordStartTime = null;
    this.wordKeystrokes = 0;
    this.wordErrors = 0;

    this.totalWordsCompleted = 0;
    this.wpmHistory = [];
    this.accuracyHistory = [];
    this.totalScore = 0;
    this.longestWord = '';

    this._cacheDOM();
    this._bindEvents();
    this._initResponsiveScaler();
    this._loadPersonalBest();

    // Initialize Real-Time 60 FPS Canvas Animators for Golden Chibi Knight & Pixel Monsters
    this.heroAnimator = new HeroSkeletalAnimator(this.dom.heroSprite);
    this.monsterAnimator = new MonsterSpriteAnimator(this.dom.enemySprite);
    this._loadEnemyStage(0);

    // Hook up Educineva SDK callbacks
    educinevaSDK.onLog((entry, allLogs) => this._renderSdkLog(allLogs));
    educinevaSDK.onInit((config) => this._handleEducinevaInit(config));

    // Fire EDUCINEVA_GAME_READY on load!
    educinevaSDK.sendGameReady();
  }

  _cacheDOM() {
    this.dom = {
      gameStage: document.getElementById('game-stage'),
      battleArena: document.getElementById('battle-arena'),
      teamBadge: document.getElementById('team-badge'),
      difficultyPill: document.getElementById('difficulty-pill'),
      heroHearts: document.getElementById('hero-hearts-container'),
      chapterTitle: document.getElementById('chapter-title'),
      stageNodes: document.querySelectorAll('.stage-node'),
      timerDisplay: document.getElementById('timer-display'),
      scoreDisplay: document.getElementById('score-display'),
      enemyStatusList: document.getElementById('enemy-status-list'),
      enemyName: document.getElementById('enemy-name-display'),
      enemyHpFill: document.getElementById('enemy-hp-bar-fill'),
      enemyHpText: document.getElementById('enemy-hp-text'),

      heroBuff: document.getElementById('hero-Buff-indicator'),
      heroSprite: document.getElementById('hero-sprite-container'),
      heroFloating: document.getElementById('hero-floating-text'),
      enemyIntentText: document.getElementById('enemy-intent-text'),
      enemySprite: document.getElementById('enemy-sprite-container'),
      enemyTrait: document.getElementById('enemy-trait-banner'),
      enemyFloating: document.getElementById('enemy-floating-text'),

      spelledTilesRow: document.getElementById('spelled-tiles-row'),
      validityBadge: document.getElementById('word-validity-badge'),
      damagePreview: document.getElementById('word-damage-preview'),
      projectileLayer: document.getElementById('projectile-layer'),
      combatAnnouncement: document.getElementById('combat-announcement'),

      sourceBadge: document.getElementById('dictionary-source-badge'),
      btnHint: document.getElementById('btn-hint'),
      targetPattern: document.getElementById('target-word-pattern'),
      targetHint: document.getElementById('target-word-hint'),
      targetPinyin: document.getElementById('target-word-pinyin'),

      letterGrid: document.getElementById('letter-grid'),
      btnAttack: document.getElementById('btn-attack'),
      btnClearWord: document.getElementById('btn-clear-word'),
      btnScramble: document.getElementById('btn-scramble'),
      btnSoundToggle: document.getElementById('btn-sound-toggle'),
      btnMenu: document.getElementById('btn-menu'),

      potionHeal: document.getElementById('potion-heal'),
      potionHealCount: document.getElementById('potion-heal-count'),
      potionPower: document.getElementById('potion-power'),
      potionPowerCount: document.getElementById('potion-power-count'),
      potionPurify: document.getElementById('potion-purify'),
      potionPurifyCount: document.getElementById('potion-purify-count'),

      metricWpm: document.getElementById('metric-wpm'),
      metricAccuracy: document.getElementById('metric-accuracy'),
      metricWords: document.getElementById('metric-words'),
      metricGemRule: document.getElementById('metric-gem-rule'),

      startModal: document.getElementById('start-modal'),
      diffCards: document.querySelectorAll('.diff-card'),
      bestScoreVal: document.getElementById('best-score-val'),
      bestWpmVal: document.getElementById('best-wpm-val'),
      bestWordVal: document.getElementById('best-word-val'),
      btnStartAdventure: document.getElementById('btn-start-adventure'),

      gameoverModal: document.getElementById('gameover-modal'),
      gameoverBadge: document.getElementById('gameover-badge'),
      gameoverTitle: document.getElementById('gameover-title'),
      gameoverSubtitle: document.getElementById('gameover-subtitle'),
      sumTotalWords: document.getElementById('sum-total-words'),
      sumAvgWpm: document.getElementById('sum-avg-wpm'),
      sumAccuracy: document.getElementById('sum-accuracy'),
      sumFinalScore: document.getElementById('sum-final-score'),
      btnPlayAgain: document.getElementById('btn-play-again'),
      btnChangeDiff: document.getElementById('btn-change-difficulty'),

      // Sandbox Simulator Modal Controls
      sandboxDrawer: document.getElementById('sandbox-drawer'),
      btnToggleSandbox: document.getElementById('btn-toggle-sandbox'),
      btnCloseSandbox: document.getElementById('btn-close-sandbox'),
      simScene: document.getElementById('sim-scene'),
      simDictMode: document.getElementById('sim-dict-mode'),
      simLevel: document.getElementById('sim-level'),
      simTeam: document.getElementById('sim-team'),
      simTime: document.getElementById('sim-time'),
      simWords: document.getElementById('sim-words'),
      btnSendSimInit: document.getElementById('btn-send-sim-init'),
      btnClearLog: document.getElementById('btn-clear-log'),
      sdkEventLog: document.getElementById('sdk-event-log')
    };
  }

  _bindEvents() {
    // Difficulty Card Selection (Extracurricular Start Modal)
    this.dom.diffCards.forEach((card) => {
      card.addEventListener('click', () => {
        this.dom.diffCards.forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
        this.selectedLevel = card.dataset.level;
        soundManager.playTileSelect(2);
      });
    });

    // Start Extracurricular Game
    this.dom.btnStartAdventure.addEventListener('click', () => {
      this.startNewSession({
        scene: 'extracurricular',
        useBuiltInDictionary: true,
        dictionaryLevel: this.selectedLevel,
        timeLimit: 180,
        myTeam: null,
        words: []
      });
    });

    // Physical Keyboard Listener
    window.addEventListener('keydown', (e) => {
      // Do not intercept typing if user is editing the Sandbox Simulator inputs
      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return;

      if (!this.isGameRunning || this.isAnimatingTurn) return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        this._handleBackspace();
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        this.clearStagedWord();
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        if (!this.dom.btnAttack.disabled) {
          this.executePlayerAttack();
        } else {
          this._recordTypingError();
        }
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        this.scrambleBoard();
        return;
      }

      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        this._handlePhysicalKeyPress(e.key.toLowerCase());
      }
    });

    // UI Buttons
    this.dom.btnAttack.addEventListener('click', () => this.executePlayerAttack());
    this.dom.btnClearWord.addEventListener('click', () => this.clearStagedWord());
    this.dom.btnScramble.addEventListener('click', () => this.scrambleBoard());
    this.dom.btnHint.addEventListener('click', () => this.triggerTargetWordHint());

    // Allow clicking top stage nodes (1, 2, 3, Boss) to preview/switch Monster stages
    this.dom.stageNodes.forEach((node) => {
      node.style.cursor = 'pointer';
      node.addEventListener('click', () => {
        const idx = Number(node.dataset.stage) || 0;
        this._loadEnemyStage(idx);
      });
    });

    this.dom.btnSoundToggle.addEventListener('click', () => {
      const muted = soundManager.toggleMute();
      this.dom.btnSoundToggle.textContent = muted ? '🔇 Muted' : '🔊 SFX';
    });

    this.dom.btnMenu.addEventListener('click', () => {
      this.dom.startModal.classList.remove('hidden');
    });

    // Potions
    this.dom.potionHeal.addEventListener('click', () => this.usePotion('heal'));
    this.dom.potionPower.addEventListener('click', () => this.usePotion('power'));
    this.dom.potionPurify.addEventListener('click', () => this.usePotion('purify'));

    // Game Over Modal Actions
    this.dom.btnPlayAgain.addEventListener('click', () => {
      this.dom.gameoverModal.classList.add('hidden');
      this.startNewSession(educinevaSDK.config);
    });

    this.dom.btnChangeDiff.addEventListener('click', () => {
      this.dom.gameoverModal.classList.add('hidden');
      this.dom.startModal.classList.remove('hidden');
    });

    // Sandbox Simulator Modal Controls
    this.dom.btnToggleSandbox.addEventListener('click', () => {
      this.dom.sandboxDrawer.classList.toggle('hidden');
    });

    if (this.dom.btnCloseSandbox) {
      this.dom.btnCloseSandbox.addEventListener('click', () => {
        this.dom.sandboxDrawer.classList.add('hidden');
      });
    }

    this.dom.btnSendSimInit.addEventListener('click', () => {
      let parsedWords = [];
      try {
        parsedWords = JSON.parse(this.dom.simWords.value || '[]');
      } catch (err) {
        alert('Invalid JSON in Teacher Custom Words textarea!');
        return;
      }

      const initMessage = {
        type: 'EDUCINEVA_INIT',
        payload: {
          scene: this.dom.simScene.value,
          useBuiltInDictionary: this.dom.simDictMode.value === 'builtin',
          dictionaryLevel: this.dom.simLevel.value,
          timeLimit: Number(this.dom.simTime.value) || 180,
          myTeam: this.dom.simTeam.value,
          words: parsedWords
        }
      };

      this.dom.sandboxDrawer.classList.add('hidden');
      // Dispatch genuine window message event to test the full postMessage listener pipeline
      window.postMessage(initMessage, '*');
    });

    this.dom.btnClearLog.addEventListener('click', () => {
      educinevaSDK.eventLog = [];
      this._renderSdkLog([]);
    });
  }

  /**
   * Responsive 16:9 Stage Auto-Scaler
   */
  _initResponsiveScaler() {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const targetW = 1280;
      const targetH = 720;
      const scale = Math.min((vw - 12) / targetW, (vh - 12) / targetH);
      this.dom.gameStage.style.transform = `scale(${Math.max(0.35, Math.min(1.35, scale))})`;
    };
    window.addEventListener('resize', updateScale);
    updateScale();
  }

  /**
   * Handle EDUCINEVA_INIT message from platform or sandbox simulator
   */
  _handleEducinevaInit(config) {
    if (config.scene === 'in-class') {
      // In-class mode: Teacher controls difficulty/words in sandbox; start battle immediately!
      this.dom.startModal.classList.add('hidden');
      this.dom.gameoverModal.classList.add('hidden');
      this.startNewSession(config);
    } else {
      // Extracurricular mode: Update default level and show Difficulty Picker on Main Screen
      this.selectedLevel = config.dictionaryLevel || 'Level 1';
      this.dom.diffCards.forEach((c) => {
        c.classList.toggle('selected', c.dataset.level === this.selectedLevel);
      });
      if (!config.useBuiltInDictionary && config.words && config.words.length > 0) {
        // Teacher provided extracurricular practice word list
        this.dom.startModal.classList.add('hidden');
        this.startNewSession(config);
      } else {
        this.dom.startModal.classList.remove('hidden');
      }
    }
  }

  /**
   * Start or Reset a Game Session
   */
  startNewSession(config) {
    this.dom.startModal.classList.add('hidden');
    this.dom.gameoverModal.classList.add('hidden');

    this.scene = config.scene || 'extracurricular';
    this.selectedLevel = config.dictionaryLevel || this.selectedLevel || 'Level 1';
    this.timeLimit = Number(config.timeLimit) > 0 ? Number(config.timeLimit) : 180;
    this.timeRemaining = this.timeLimit;

    // Configure Dictionary Manager (Dual-Track rule)
    dictionaryManager.configure({
      useBuiltInDictionary: config.useBuiltInDictionary,
      dictionaryLevel: this.selectedLevel,
      words: config.words || []
    });

    const diffConfig = dictionaryManager.getDifficultyConfig();

    // Update Top Header Badges
    this.dom.difficultyPill.textContent = `${diffConfig.id} (${diffConfig.ageBadge})`;
    this.dom.metricGemRule.textContent = `${diffConfig.gemThreshold}+ Letters`;

    if (this.scene === 'in-class' && config.myTeam) {
      this.dom.teamBadge.classList.remove('hidden', 'team-blue', 'team-red');
      const teamLower = String(config.myTeam).toLowerCase();
      this.dom.teamBadge.classList.add(teamLower === 'red' ? 'team-red' : 'team-blue');
      this.dom.teamBadge.textContent = `${teamLower.toUpperCase()} TEAM`;
    } else {
      this.dom.teamBadge.classList.add('hidden');
    }

    // Update Dictionary Source Badge on Scroll
    if (dictionaryManager.usingTeacherDictionary) {
      this.dom.sourceBadge.textContent = '👩‍🏫 TEACHER WORD LIST';
      this.dom.sourceBadge.classList.add('teacher-active');
    } else {
      this.dom.sourceBadge.textContent = `🎯 ${diffConfig.id.toUpperCase()} TARGET WORD`;
      this.dom.sourceBadge.classList.remove('teacher-active');
    }

    // Reset Hero & Telemetry
    this.heroMaxHearts = diffConfig.heroMaxHearts;
    this.heroHearts = this.heroMaxHearts;
    this.powerBuffActive = false;
    this.dom.heroBuff.classList.add('hidden');
    this.potions = { heal: 2, power: 1, purify: 1 };

    this.totalWordsCompleted = 0;
    this.wpmHistory = [];
    this.accuracyHistory = [];
    this.totalScore = 0;

    this._renderHeroHearts();
    this._renderPotions();
    this._updateTelemetryHUD(0, 100);
    this.dom.scoreDisplay.textContent = '0';

    // Load Stage 1 Enemy
    this._loadEnemyStage(0);

    // Generate Smart 4x4 Letter Grid
    this._populateInitialGrid();
    this._updateTargetWordScroll();

    // Start Timer
    this.isGameRunning = true;
    this.isAnimatingTurn = false;
    this._startCountdownTimer();
  }

  _startCountdownTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this._renderTimer();

    this.timerInterval = setInterval(() => {
      if (!this.isGameRunning) return;
      this.timeRemaining = Math.max(0, this.timeRemaining - 1);
      this._renderTimer();

      if (this.timeRemaining <= 0) {
        this.finishGame('TIME_UP');
      }
    }, 1000);
  }

  _renderTimer() {
    const mins = String(Math.floor(this.timeRemaining / 60)).padStart(2, '0');
    const secs = String(this.timeRemaining % 60).padStart(2, '0');
    this.dom.timerDisplay.textContent = `${mins}:${secs}`;
  }

  /**
   * Load Enemy Encounter (0..7)
   */
  _loadEnemyStage(index) {
    this.stageIndex = index % ENEMY_ROSTER.length;
    const template = ENEMY_ROSTER[this.stageIndex];
    const diffConfig = dictionaryManager.getDifficultyConfig();

    this.currentEnemy = template;
    this.enemyMaxHp = Math.round(template.baseHp * diffConfig.monsterHpMultiplier);
    this.enemyHp = this.enemyMaxHp;
    this.enemyStatus = { freeze: 0, poison: 0, weak: 0 };

    // Update Top Bar & Stage Visuals
    this.dom.chapterTitle.textContent = template.title;
    this.dom.enemyName.textContent = template.name;
    this.dom.enemyTrait.textContent = template.trait;
    this.dom.battleArena.classList.toggle('boss-stage', Boolean(template.isBoss));

    const activeNodeIdx = this.stageIndex % 4;
    this.dom.stageNodes.forEach((node, idx) => {
      node.classList.remove('active', 'cleared');
      if (idx < activeNodeIdx) node.classList.add('cleared');
      if (idx === activeNodeIdx) node.classList.add('active');
    });

    if (this.monsterAnimator) {
      this.monsterAnimator.setMonster(template);
    }
    this._renderEnemyHp();
    this._renderEnemyStatus();
    this._renderEnemyIntent();
  }

  /**
   * Populate 16 Tiles in the 4x4 Grid using Smart Seeding
   */
  _populateInitialGrid() {
    const letters = dictionaryManager.generateSmart16Letters();
    this.tiles = letters.map((letter, index) => ({
      id: `tile_${Date.now()}_${index}`,
      index,
      letter,
      gem: null,
      locked: false,
      plague: false,
      used: false,
      dropRows: Math.floor(index / 4) + 1
    }));
    this.stagedTiles = [];
    this.hintTileId = null;
    this._resetWordTypingTimer();
    this._renderGrid();
    this._renderStagedWord();
  }

  _resetWordTypingTimer() {
    this.wordStartTime = null;
    this.wordKeystrokes = 0;
    this.wordErrors = 0;
  }

  /**
   * Physical Keyboard Letter Selection (Automatically prioritizes Gem tiles!)
   */
  _handlePhysicalKeyPress(char) {
    if (!this.wordStartTime) {
      this.wordStartTime = performance.now();
    }
    this.wordKeystrokes++;

    // Find available matching tiles in the 4x4 grid
    const candidates = this.tiles.filter(
      (t) => !t.used && !t.locked && t.letter.toLowerCase() === char
    );

    if (candidates.length === 0) {
      this._recordTypingError();
      return;
    }

    // Prefer tiles with a Gem attached so students automatically get maximum power
    candidates.sort((a, b) => (b.gem ? 1 : 0) - (a.gem ? 1 : 0));
    this.selectTile(candidates[0]);
  }

  _handleBackspace() {
    if (this.stagedTiles.length === 0) return;
    this.wordKeystrokes++;
    this.wordErrors++; // Backspace counts as a minor correction in accuracy metric
    const removed = this.stagedTiles.pop();
    removed.used = false;
    soundManager.playTileRemove();
    this._renderGrid();
    this._renderStagedWord();
  }

  _recordTypingError() {
    this.wordKeystrokes++;
    this.wordErrors++;
    soundManager.playError();
    this.dom.spelledTilesRow.classList.remove('hurt-anim');
    void this.dom.spelledTilesRow.offsetWidth;
    this.dom.spelledTilesRow.classList.add('hurt-anim');
  }

  /**
   * Select a tile from the 4x4 Grid (via Keyboard or Mouse/Touch tap)
   */
  selectTile(tile) {
    if (!tile || tile.used || tile.locked) return;
    if (!this.wordStartTime) {
      this.wordStartTime = performance.now();
      this.wordKeystrokes = Math.max(1, this.wordKeystrokes);
    }

    tile.used = true;
    this.stagedTiles.push(tile);
    this.hintTileId = null;

    soundManager.playTileSelect(this.stagedTiles.length - 1);
    this._renderGrid();
    this._renderStagedWord();
  }

  /**
   * Deselect a tile from the Staging Row (when clicked)
   */
  deselectStagedTile(tileIndex) {
    const [removed] = this.stagedTiles.splice(tileIndex, 1);
    if (removed) {
      removed.used = false;
      soundManager.playTileRemove();
      this._renderGrid();
      this._renderStagedWord();
    }
  }

  clearStagedWord() {
    if (this.stagedTiles.length === 0) return;
    this.stagedTiles.forEach((t) => {
      t.used = false;
    });
    this.stagedTiles = [];
    soundManager.playTileRemove();
    this._resetWordTypingTimer();
    this._renderGrid();
    this._renderStagedWord();
  }

  /**
   * Calculate Damage, Gems, and Validity for Currently Staged Word
   */
  _evaluateStagedWord() {
    const word = this.stagedTiles.map((t) => t.letter).join('').toLowerCase();
    const validation = dictionaryManager.validateWord(word);

    if (!validation.valid) {
      return {
        word,
        valid: false,
        isTargetWord: false,
        wordId: null,
        damage: 0,
        gemsUsed: []
      };
    }

    // Bookworm Adventures Damage Formula:
    // Sum of letter rarity points * length multiplier * relics * gems * target bonus
    let letterPointsSum = 0;
    const gemsUsed = [];

    for (const t of this.stagedTiles) {
      const stat = LETTER_STATS[t.letter.toLowerCase()] || { points: 1 };
      letterPointsSum += stat.points;
      if (t.gem) {
        gemsUsed.push(t.gem);
      }
    }

    const len = word.length;
    const lengthBonus = Math.pow(Math.max(1, len - 1), 1.45);
    let baseDamage = Math.round((letterPointsSum * 3.2 + lengthBonus * 4.5) * 1.15); // +15% Valor Blade relic

    // Target Word 2x Critical Bonus (+ Wisdom Tome)
    if (validation.isTargetWord) {
      baseDamage = Math.round(baseDamage * 2.0);
    }

    // Ruby Gem Fire Multiplier
    const rubyCount = gemsUsed.filter((g) => g.id === 'ruby').length;
    if (rubyCount > 0) {
      baseDamage = Math.round(baseDamage * (1 + rubyCount * 0.55));
    }

    // 2x Power Potion Buff
    if (this.powerBuffActive) {
      baseDamage = Math.round(baseDamage * 2.0);
    }

    return {
      word,
      valid: true,
      isTargetWord: validation.isTargetWord,
      wordId: validation.wordId,
      entry: validation.entry,
      damage: Math.max(8, baseDamage),
      gemsUsed
    };
  }

  /**
   * Execute Player Attack on Submit / Enter
   */
  async executePlayerAttack() {
    if (this.isAnimatingTurn || !this.isGameRunning) return;
    const evalResult = this._evaluateStagedWord();
    if (!evalResult.valid) {
      this._recordTypingError();
      return;
    }

    this.isAnimatingTurn = true;

    // 1. Calculate Typing WPM & Accuracy for this completed word
    const now = performance.now();
    const elapsedMinutes = this.wordStartTime
      ? Math.max(0.025, (now - this.wordStartTime) / 60000)
      : 0.08;
    const rawWpm = Math.round(evalResult.word.length / 5 / elapsedMinutes);
    const wordWpm = Math.min(165, Math.max(18, rawWpm));

    const totalKeys = Math.max(evalResult.word.length, this.wordKeystrokes);
    const correctKeys = Math.max(1, totalKeys - this.wordErrors);
    const wordAccuracy = Math.min(100, Math.max(40, Math.round((correctKeys / totalKeys) * 100)));

    // 2. Calculate Score Earned
    let scoreEarned = evalResult.damage * 10;
    if (evalResult.isTargetWord) scoreEarned += 150;
    const diamondCount = evalResult.gemsUsed.filter((g) => g.id === 'diamond').length;
    if (diamondCount > 0) {
      scoreEarned += diamondCount * 100;
      this.potions.heal++;
    }

    // 3. Report Real-Time Word Metrics to Educineva Platform!
    educinevaSDK.sendWordCompleted({
      wordId: evalResult.wordId,
      wpm: wordWpm,
      accuracy: wordAccuracy,
      scoreEarned
    });

    // 4. Update Session Telemetry
    this.totalWordsCompleted++;
    this.wpmHistory.push(wordWpm);
    this.accuracyHistory.push(wordAccuracy);
    this.totalScore += scoreEarned;
    if (evalResult.word.length > this.longestWord.length) {
      this.longestWord = evalResult.word.toUpperCase();
    }

    this.dom.scoreDisplay.textContent = String(this.totalScore);
    this._updateTelemetryHUD(wordWpm, wordAccuracy);
    this._savePersonalBest();

    // 5. Determine if a NEW Gem Tile spawns from this word!
    const diffConfig = dictionaryManager.getDifficultyConfig();
    const shouldSpawnGem =
      evalResult.word.length >= diffConfig.gemThreshold || evalResult.isTargetWord;

    // Advance Target Word if the student spelled the current target word
    const currentTarget = dictionaryManager.getCurrentTargetWord();
    if (
      evalResult.isTargetWord &&
      currentTarget &&
      currentTarget.text.toLowerCase() === evalResult.word
    ) {
      dictionaryManager.advanceTargetWord();
    }

    // 6. Trigger Hero Attack Animation & Projectile
    soundManager.playHeroAttack(evalResult.isTargetWord || this.powerBuffActive);
    this._showCombatAnnouncement(
      evalResult.isTargetWord
        ? `🎯 TARGET WORD CRIT! "${evalResult.word.toUpperCase()}" (${evalResult.damage} DMG!)`
        : `⚔️ "${evalResult.word.toUpperCase()}" — ${evalResult.damage} DMG!`
    );

    if (this.heroAnimator) {
      this.heroAnimator.playState('attack', 550);
    }
    this._launchProjectile(evalResult.isTargetWord ? 'fireball' : 'slash');

    await this._sleep(360);

    // 7. Apply Damage & Gem Effects to Enemy
    soundManager.playEnemyHit();
    this.enemyHp = Math.max(0, this.enemyHp - evalResult.damage);
    this._renderEnemyHp();

    if (this.monsterAnimator) {
      this.monsterAnimator.playState('hurt', 480);
    }
    this.dom.battleArena.classList.add('screen-shake');
    this._spawnFloatingText(
      this.dom.enemyFloating,
      `-${evalResult.damage} HP`,
      evalResult.isTargetWord || this.powerBuffActive ? 'crit' : 'normal'
    );

    // Process Gem Side Effects (Emerald Heal, Sapphire Freeze, Garnet Poison)
    for (const gem of evalResult.gemsUsed) {
      if (gem.id === 'emerald') {
        this.heroHearts = Math.min(this.heroMaxHearts, this.heroHearts + 1.5);
        this._renderHeroHearts();
        this._spawnFloatingText(this.dom.heroFloating, '+1.5 ❤️', 'heal');
      } else if (gem.id === 'sapphire') {
        this.enemyStatus.freeze = Math.max(this.enemyStatus.freeze, 1);
      } else if (gem.id === 'garnet') {
        this.enemyStatus.poison = Math.max(this.enemyStatus.poison, 2);
      }
    }
    this._renderEnemyStatus();

    // Consume 2x Power buff if active
    if (this.powerBuffActive) {
      this.powerBuffActive = false;
      this.dom.heroBuff.classList.add('hidden');
    }

    await this._sleep(420);
    this.dom.battleArena.classList.remove('screen-shake');

    // 8. Replenish Consumed Tiles & Spawn Earned Gem Tile
    this._replenishUsedTiles(shouldSpawnGem);
    this._updateTargetWordScroll();
    this._renderPotions();

    // 9. Check if Enemy is Defeated
    if (this.enemyHp <= 0) {
      await this._handleEnemyDefeated();
      this.isAnimatingTurn = false;
      return;
    }

    // 10. Enemy Counter-Attack Turn
    await this._executeEnemyTurn();
    this.isAnimatingTurn = false;
  }

  /**
   * Replenish consumed tiles in the 4x4 grid with authentic Bookworm Gravity Cascade Drop!
   */
  _replenishUsedTiles(spawnNewGem = false) {
    // Unlock any temporary 1-turn petrified tiles
    this.tiles.forEach((t) => {
      if (t.locked) t.locked = false;
      t.dropRows = 0;
    });

    const totalUsedCount = this.tiles.filter((t) => t.used).length;
    const remainingLetters = this.tiles
      .filter((t) => !t.used)
      .map((t) => t.letter);

    const newLetters = dictionaryManager.generateReplacementLetters(
      remainingLetters,
      totalUsedCount
    );

    let newLetterCursor = 0;
    const newlySpawnedSlots = [];

    // Process each of the 4 columns (col 0..3) independently for true gravity cascade
    for (let col = 0; col < 4; col++) {
      const surviving = [];
      for (let row = 0; row < 4; row++) {
        const idx = row * 4 + col;
        const tile = this.tiles[idx];
        if (!tile.used) {
          surviving.push({ tile, oldRow: row });
        }
      }

      const missingCount = 4 - surviving.length;
      if (missingCount === 0) continue;

      // 1. Move surviving tiles down to bottom rows (missingCount .. 3)
      for (let s = 0; s < surviving.length; s++) {
        const newRow = missingCount + s;
        const targetIdx = newRow * 4 + col;
        const { tile, oldRow } = surviving[s];
        tile.index = targetIdx;
        tile.dropRows = newRow - oldRow;
        this.tiles[targetIdx] = tile;
      }

      // 2. Spawn new replacement tiles in top rows (0 .. missingCount - 1)
      for (let r = 0; r < missingCount; r++) {
        const targetIdx = r * 4 + col;
        const letter = newLetters[newLetterCursor++] || 'e';
        const newTile = {
          id: `tile_${Date.now()}_${targetIdx}_${Math.random().toString(36).slice(2, 5)}`,
          index: targetIdx,
          letter,
          gem: null,
          locked: false,
          plague: false,
          used: false,
          dropRows: missingCount + 1
        };
        this.tiles[targetIdx] = newTile;
        newlySpawnedSlots.push(newTile);
      }
    }

    // Attach earned Gem to one of the newly dropped tiles
    if (spawnNewGem && newlySpawnedSlots.length > 0) {
      const chosen =
        newlySpawnedSlots[Math.floor(Math.random() * newlySpawnedSlots.length)];
      chosen.gem = GEM_TYPES[Math.floor(Math.random() * GEM_TYPES.length)];
      soundManager.playGemSpawn();
    }

    this.stagedTiles = [];
    this._resetWordTypingTimer();
    this._renderGrid();
    this._renderStagedWord();
  }

  /**
   * Enemy Turn Logic (Status checks, Attack, Special Tile Curses)
   */
  async _executeEnemyTurn() {
    if (!this.isGameRunning) return;

    // 1. Poison Damage Tick
    if (this.enemyStatus.poison > 0) {
      const poisonDmg = 12;
      this.enemyHp = Math.max(1, this.enemyHp - poisonDmg);
      this.enemyStatus.poison--;
      this._renderEnemyHp();
      this._renderEnemyStatus();
      this._spawnFloatingText(this.dom.enemyFloating, `☠️ -${poisonDmg} Poison`, 'heal');
      await this._sleep(350);
    }

    // 2. Freeze Check
    if (this.enemyStatus.freeze > 0) {
      this.enemyStatus.freeze--;
      this._renderEnemyStatus();
      this._showCombatAnnouncement(`❄️ ${this.currentEnemy.name} is FROZEN and skips its turn!`);
      await this._sleep(500);
      return;
    }

    // 3. Enemy Lunge & Damage
    const diffConfig = dictionaryManager.getDifficultyConfig();
    const heartDamage =
      Math.round(this.currentEnemy.baseDamage * diffConfig.enemyDamageMultiplier * 2) / 2;

    if (this.monsterAnimator) {
      this.monsterAnimator.playState('attack', 550);
    }
    soundManager.playEnemyHit();
    await this._sleep(260);

    this.heroHearts = Math.max(0, this.heroHearts - heartDamage);
    this._renderHeroHearts();
    if (this.heroAnimator) {
      this.heroAnimator.playState('hurt', 480);
    }
    this._spawnFloatingText(this.dom.heroFloating, `-${heartDamage} ❤️`, 'normal');

    // Special Enemy Tile Curse (Lava Crab / Stone Golem / Skeleton Mage / Boss locks a tile)
    if (this.currentEnemy.cursesTiles === 'lock') {
      const available = this.tiles.filter((t) => !t.used && !t.locked && !t.gem);
      if (available.length > 3) {
        const victim = available[Math.floor(Math.random() * available.length)];
        victim.locked = true;
        this._renderGrid();
      }
    }

    await this._sleep(380);

    // If Hero runs out of hearts, auto-revive with 3 hearts in classroom timed mode so student keeps playing, or trigger potion
    if (this.heroHearts <= 0) {
      if (this.potions.heal > 0) {
        this.usePotion('heal');
      } else {
        this.heroHearts = 3;
        this._renderHeroHearts();
        this._showCombatAnnouncement('🛡️ Second Wind! Hero recovers 3 Hearts!');
      }
    }
  }

  async _handleEnemyDefeated() {
    soundManager.playVictory();
    if (this.heroAnimator) {
      this.heroAnimator.playState('victory', 800);
    }
    this._spawnFloatingText(this.dom.enemyFloating, 'DEFEATED!', 'crit');
    this.totalScore += 250;
    this.dom.scoreDisplay.textContent = String(this.totalScore);

    await this._sleep(650);

    // Check if the player just defeated a Chapter Boss (stage 3 or stage 7)
    const isChapterBoss = (this.stageIndex + 1) % 4 === 0;
    if (!isChapterBoss && this.stageIndex < ENEMY_ROSTER.length - 1) {
      // Advance to next monster in current chapter
      this._loadEnemyStage(this.stageIndex + 1);
      this._showCombatAnnouncement(`⚠️ Challenger Approaching: ${this.currentEnemy.name}!`);
    } else {
      // Defeated the Chapter Boss!
      if ((this.scene === 'in-class' || this.stageIndex < ENEMY_ROSTER.length - 1) && this.timeRemaining > 15) {
        this.totalScore += 500;
        this.dom.scoreDisplay.textContent = String(this.totalScore);
        const nextStage = (this.stageIndex + 1) % ENEMY_ROSTER.length;
        this._loadEnemyStage(nextStage);
        this._showCombatAnnouncement(`👑 BOSS VANQUISHED! +500 Bonus! Advancing to ${this.currentEnemy.name}!`);
      } else {
        this.finishGame('VICTORY');
      }
    }
  }

  /**
   * Scramble all 16 tiles (Costs 1 turn / Enemy counterattacks)
   */
  async scrambleBoard() {
    if (this.isAnimatingTurn || !this.isGameRunning) return;
    this.isAnimatingTurn = true;
    dictionaryManager.advanceTargetWord();
    this._populateInitialGrid();
    this._updateTargetWordScroll();
    this._showCombatAnnouncement('🔀 Board Scrambled! Enemy takes a free strike!');
    await this._sleep(350);
    await this._executeEnemyTurn();
    this.isAnimatingTurn = false;
  }

  /**
   * Highlight a needed letter for the current Target Word
   */
  triggerTargetWordHint() {
    const target = dictionaryManager.getCurrentTargetWord();
    if (!target) return;

    const currentTyped = this.stagedTiles.map((t) => t.letter.toLowerCase()).join('');
    let nextCharNeeded = target.text[0];

    if (target.text.startsWith(currentTyped) && currentTyped.length < target.text.length) {
      nextCharNeeded = target.text[currentTyped.length];
    } else {
      this.clearStagedWord();
      nextCharNeeded = target.text[0];
    }

    const matchTile = this.tiles.find(
      (t) => !t.used && !t.locked && t.letter.toLowerCase() === nextCharNeeded
    );

    if (matchTile) {
      this.hintTileId = matchTile.id;
      soundManager.playGemSpawn();
      this._renderGrid();
    }
  }

  /**
   * Free-Action Potions
   */
  usePotion(type) {
    if (!this.isGameRunning || this.potions[type] <= 0) return;

    if (type === 'heal') {
      this.potions.heal--;
      this.heroHearts = Math.min(this.heroMaxHearts, this.heroHearts + 2);
      soundManager.playPotion();
      this._renderHeroHearts();
      this._spawnFloatingText(this.dom.heroFloating, '+2 ❤️ Potion!', 'heal');
    } else if (type === 'power') {
      if (this.powerBuffActive) return;
      this.potions.power--;
      this.powerBuffActive = true;
      soundManager.playPotion();
      this.dom.heroBuff.classList.remove('hidden');
      this._spawnFloatingText(this.dom.heroFloating, '⚡ 2x POWER!', 'crit');
      this._renderStagedWord();
    } else if (type === 'purify') {
      this.potions.purify--;
      soundManager.playPotion();
      // Unlock all tiles and grant 2 random gems
      this.tiles.forEach((t) => {
        t.locked = false;
        t.plague = false;
      });
      const plainTiles = this.tiles.filter((t) => !t.used && !t.gem);
      for (let i = 0; i < Math.min(2, plainTiles.length); i++) {
        plainTiles[i].gem = GEM_TYPES[Math.floor(Math.random() * GEM_TYPES.length)];
      }
      this._renderGrid();
      this._spawnFloatingText(this.dom.heroFloating, '✨ Purified + 2 Gems!', 'crit');
    }

    this._renderPotions();
  }

  /**
   * End Session & Report Final Metrics via EDUCINEVA_GAME_OVER
   */
  finishGame(reason = 'VICTORY') {
    if (!this.isGameRunning) return;
    this.isGameRunning = false;
    if (this.timerInterval) clearInterval(this.timerInterval);

    const avgWpm =
      this.wpmHistory.length > 0
        ? Math.round(this.wpmHistory.reduce((a, b) => a + b, 0) / this.wpmHistory.length)
        : 0;
    const overallAccuracy =
      this.accuracyHistory.length > 0
        ? Math.round(this.accuracyHistory.reduce((a, b) => a + b, 0) / this.accuracyHistory.length)
        : 100;

    // Report EDUCINEVA_GAME_OVER to platform!
    const summary = educinevaSDK.sendGameOver({
      totalWords: this.totalWordsCompleted,
      avgWpm,
      overallAccuracy,
      finalScore: this.totalScore
    });

    this._savePersonalBest();

    // Populate Summary Modal
    this.dom.gameoverBadge.textContent =
      reason === 'VICTORY' ? '🏆 VICTORY REPORT' : '⏱️ TIME UP • SESSION REPORT';
    this.dom.gameoverTitle.textContent =
      reason === 'VICTORY' ? 'Demon King Vanquished!' : 'Battle Time Completed!';
    this.dom.sumTotalWords.textContent = String(summary.totalWords);
    this.dom.sumAvgWpm.textContent = `${summary.avgWpm} WPM`;
    this.dom.sumAccuracy.textContent = `${summary.overallAccuracy}%`;
    this.dom.sumFinalScore.textContent = String(summary.finalScore);

    // Hide "Change Difficulty" button if in teacher-locked classroom mode
    this.dom.btnChangeDiff.classList.toggle('hidden', this.scene === 'in-class');

    this.dom.gameoverModal.classList.remove('hidden');
    soundManager.playVictory();
  }

  /* ================= UI RENDERING HELPERS ================= */

  _renderGrid() {
    this.dom.letterGrid.innerHTML = '';
    this.tiles.forEach((tile) => {
      const btn = document.createElement('div');
      btn.className = 'letter-tile';
      if (tile.used) btn.classList.add('used');
      if (tile.locked) btn.classList.add('locked');
      if (tile.plague) btn.classList.add('plague');
      if (tile.gem) btn.classList.add(`gem-${tile.gem.id}`);
      if (tile.id === this.hintTileId) btn.classList.add('hint-pulse');
      if (tile.dropRows && tile.dropRows > 0) {
        btn.classList.add('gravity-drop');
        btn.style.setProperty('--drop-rows', String(tile.dropRows));
        tile.dropRows = 0;
      }

      const stat = LETTER_STATS[tile.letter.toLowerCase()] || { dots: 1 };
      let dotsHtml = '';
      for (let d = 0; d < stat.dots; d++) {
        dotsHtml += '<span class="tile-dot"></span>';
      }

      const badgeHtml = tile.locked
        ? '<span class="tile-badge-icon">🪨</span>'
        : tile.gem
        ? `<span class="tile-badge-icon">${tile.gem.icon}</span>`
        : '';

      btn.innerHTML = `
        ${badgeHtml}
        <span class="tile-letter">${tile.letter.toUpperCase()}</span>
        <div class="tile-dots">${dotsHtml}</div>
        <span class="tile-gem-socket"></span>
      `;

      btn.addEventListener('click', () => {
        if (!this.isGameRunning || this.isAnimatingTurn) return;
        this.selectTile(tile);
      });

      this.dom.letterGrid.appendChild(btn);
    });
  }

  _renderStagedWord() {
    this.dom.spelledTilesRow.innerHTML = '';

    if (this.stagedTiles.length === 0) {
      this.dom.spelledTilesRow.innerHTML =
        '<span class="staging-placeholder">Type letters on physical keyboard or tap tiles below...</span>';
      this.dom.validityBadge.className = 'validity-badge neutral';
      this.dom.validityBadge.textContent = 'Ready to Type';
      this.dom.damagePreview.textContent = '';
      this.dom.btnAttack.disabled = true;
      return;
    }

    this.stagedTiles.forEach((tile, idx) => {
      const el = document.createElement('div');
      el.className = 'staged-tile';
      if (tile.gem) el.classList.add(`gem-${tile.gem.id}`);
      el.textContent = tile.letter.toUpperCase();
      el.title = 'Click to remove letter';
      el.addEventListener('click', () => this.deselectStagedTile(idx));
      this.dom.spelledTilesRow.appendChild(el);
    });

    const evalResult = this._evaluateStagedWord();
    if (evalResult.valid) {
      this.dom.btnAttack.disabled = false;
      if (evalResult.isTargetWord) {
        this.dom.validityBadge.className = 'validity-badge target-match';
        this.dom.validityBadge.textContent = '🎯 TARGET WORD! (2x CRIT + GEM!)';
      } else {
        this.dom.validityBadge.className = 'validity-badge valid';
        this.dom.validityBadge.textContent = '✓ Valid Word';
      }
      this.dom.damagePreview.textContent = `⚔️ ${evalResult.damage} Damage (Press Enter)`;
    } else {
      this.dom.btnAttack.disabled = true;
      this.dom.validityBadge.className = 'validity-badge invalid';
      this.dom.validityBadge.textContent =
        evalResult.word.length < 3 ? 'Need 3+ Letters' : 'Not in Dictionary';
      this.dom.damagePreview.textContent = '';
    }
  }

  _updateTargetWordScroll() {
    const target = dictionaryManager.getCurrentTargetWord();
    if (!target) return;

    // Mask pattern e.g. A _ _ L E or _ _ _ _ _
    const chars = target.text.toUpperCase().split('');
    const pattern = chars.map((c, i) => (i === 0 ? c : '_')).join(' ');

    this.dom.targetPattern.textContent = `${pattern} (${chars.length} Letters)`;
    this.dom.targetHint.textContent = target.hint || 'Spell the target word!';
    this.dom.targetPinyin.textContent = target.pinyin ? `[ ${target.pinyin} ]` : '';
  }

  _renderHeroHearts() {
    this.dom.heroHearts.innerHTML = '';
    for (let i = 1; i <= this.heroMaxHearts; i++) {
      const span = document.createElement('span');
      if (this.heroHearts >= i) {
        span.className = 'heart-icon';
        span.textContent = '❤️';
      } else if (this.heroHearts >= i - 0.5) {
        span.className = 'heart-icon half';
        span.textContent = '💔';
      } else {
        span.className = 'heart-icon empty';
        span.textContent = '🖤';
      }
      this.dom.heroHearts.appendChild(span);
    }
    const num = document.createElement('span');
    num.className = 'hp-numeric';
    num.textContent = `${this.heroHearts}/${this.heroMaxHearts}`;
    this.dom.heroHearts.appendChild(num);
  }

  _renderEnemyHp() {
    const pct = Math.max(0, Math.min(100, (this.enemyHp / this.enemyMaxHp) * 100));
    this.dom.enemyHpFill.style.width = `${pct}%`;
    this.dom.enemyHpText.textContent = `${this.enemyHp} / ${this.enemyMaxHp} HP`;
  }

  _renderEnemyStatus() {
    this.dom.enemyStatusList.innerHTML = '';
    if (this.enemyStatus.freeze > 0) {
      this.dom.enemyStatusList.innerHTML += `<span class="status-pill status-freeze">❄️ Frozen (${this.enemyStatus.freeze})</span>`;
    }
    if (this.enemyStatus.poison > 0) {
      this.dom.enemyStatusList.innerHTML += `<span class="status-pill status-poison">☠️ Poison (${this.enemyStatus.poison})</span>`;
    }
  }

  _renderEnemyIntent() {
    if (!this.currentEnemy) return;
    const diffConfig = dictionaryManager.getDifficultyConfig();
    const dmg =
      Math.round(this.currentEnemy.baseDamage * diffConfig.enemyDamageMultiplier * 2) / 2;
    this.dom.enemyIntentText.textContent = `${this.currentEnemy.abilityName} (${dmg} ❤️)`;
  }

  _renderPotions() {
    this.dom.potionHealCount.textContent = String(this.potions.heal);
    this.dom.potionHeal.disabled = this.potions.heal <= 0;

    this.dom.potionPowerCount.textContent = String(this.potions.power);
    this.dom.potionPower.disabled = this.potions.power <= 0;

    this.dom.potionPurifyCount.textContent = String(this.potions.purify);
    this.dom.potionPurify.disabled = this.potions.purify <= 0;
  }

  _updateTelemetryHUD(lastWpm, lastAcc) {
    const avgWpm =
      this.wpmHistory.length > 0
        ? Math.round(this.wpmHistory.reduce((a, b) => a + b, 0) / this.wpmHistory.length)
        : lastWpm;
    const avgAcc =
      this.accuracyHistory.length > 0
        ? Math.round(this.accuracyHistory.reduce((a, b) => a + b, 0) / this.accuracyHistory.length)
        : lastAcc;

    this.dom.metricWpm.innerHTML = `${lastWpm} <small>/ ${avgWpm} WPM</small>`;
    this.dom.metricAccuracy.textContent = `${avgAcc}%`;
    this.dom.metricWords.textContent = String(this.totalWordsCompleted);
  }

  _launchProjectile(type = 'slash') {
    const proj = document.createElement('div');
    proj.className = 'magic-projectile';
    if (type === 'fireball') {
      proj.innerHTML = '<div class="pixel-fireball-sprite"></div>';
    } else {
      proj.textContent = '⚔️';
    }
    this.dom.projectileLayer.appendChild(proj);
    setTimeout(() => proj.remove(), 460);
  }

  _spawnFloatingText(container, text, type = 'normal') {
    const el = document.createElement('div');
    el.className = `float-dmg ${type}`;
    el.textContent = text;
    container.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  _showCombatAnnouncement(text) {
    this.dom.combatAnnouncement.textContent = text;
    this.dom.combatAnnouncement.classList.remove('hidden');
    clearTimeout(this._announceTimer);
    this._announceTimer = setTimeout(() => {
      this.dom.combatAnnouncement.classList.add('hidden');
    }, 2200);
  }

  _loadPersonalBest() {
    try {
      const saved = JSON.parse(localStorage.getItem('lexiquest_personal_best') || '{}');
      this.dom.bestScoreVal.textContent = String(saved.bestScore || 0);
      this.dom.bestWpmVal.textContent = `${saved.bestWpm || 0} WPM`;
      this.dom.bestWordVal.textContent = saved.longestWord || '-';
    } catch (e) {
      // Ignore storage restrictions in sandboxed iframes
    }
  }

  _savePersonalBest() {
    try {
      const saved = JSON.parse(localStorage.getItem('lexiquest_personal_best') || '{}');
      const maxWpm = this.wpmHistory.length > 0 ? Math.max(...this.wpmHistory) : 0;
      const updated = {
        bestScore: Math.max(saved.bestScore || 0, this.totalScore),
        bestWpm: Math.max(saved.bestWpm || 0, maxWpm),
        longestWord:
          this.longestWord.length >= (saved.longestWord || '').length
            ? this.longestWord
            : saved.longestWord || '-'
      };
      localStorage.setItem('lexiquest_personal_best', JSON.stringify(updated));
      this.dom.bestScoreVal.textContent = String(updated.bestScore);
      this.dom.bestWpmVal.textContent = `${updated.bestWpm} WPM`;
      this.dom.bestWordVal.textContent = updated.longestWord;
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  _renderSdkLog(logs) {
    if (!this.dom.sdkEventLog) return;
    this.dom.sdkEventLog.innerHTML = logs
      .map(
        (item) => `
        <div class="log-item ${item.direction}">
          <div class="log-meta">[${item.time}] ${item.direction} → ${item.type}</div>
          <div class="log-json">${JSON.stringify(item.payload)}</div>
        </div>
      `
      )
      .join('');
  }

  _sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.lexiQuestGame = new LexiQuestGame();
});
