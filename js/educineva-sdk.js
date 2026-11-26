/**
 * Educineva Platform PostMessage SDK & Lifecycle Manager
 * Supports Mode B: Immersive Individual Typing Game
 *
 * Outgoing Events:
 *  - EDUCINEVA_GAME_READY
 *  - EDUCINEVA_WORD_COMPLETED: { wordId, wpm, accuracy, scoreEarned }
 *  - EDUCINEVA_GAME_OVER: { totalWords, avgWpm, overallAccuracy, finalScore }
 *
 * Incoming Events:
 *  - EDUCINEVA_INIT: {
 *      scene: 'in-class' | 'extracurricular',
 *      useBuiltInDictionary: boolean,
 *      dictionaryLevel: 'Level 1' | 'Level 2' | 'Level 3',
 *      timeLimit: number,
 *      myTeam: 'red' | 'blue',
 *      words: Array<{ id: string, text: string, hint?: string, pinyin?: string }>
 *    }
 */

export class EducinevaSDK {
  constructor() {
    this.isInitializedByPlatform = false;
    this.config = {
      scene: 'extracurricular', // Default standalone mode
      useBuiltInDictionary: true,
      dictionaryLevel: 'Level 1',
      timeLimit: 180,
      myTeam: null,
      words: []
    };

    this.eventLog = [];
    this.onInitCallbacks = [];
    this.onLogCallbacks = [];

    this._setupListener();
  }

  _setupListener() {
    window.addEventListener('message', (event) => {
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'EDUCINEVA_INIT' && data.payload) {
        this._logEvent('INCOMING', 'EDUCINEVA_INIT', data.payload);
        this.applyInitPayload(data.payload, true);
      }
    });
  }

  /**
   * Notify Educineva parent container that the game is loaded and ready for EDUCINEVA_INIT
   */
  sendGameReady() {
    const message = { type: 'EDUCINEVA_GAME_READY' };
    this._postToParent(message);
    this._logEvent('OUTGOING', 'EDUCINEVA_GAME_READY', {});
  }

  /**
   * Report real-time word completion metrics
   * @param {{ wordId: string, wpm: number, accuracy: number, scoreEarned: number }} metrics
   */
  sendWordCompleted({ wordId, wpm, accuracy, scoreEarned }) {
    const payload = {
      wordId: String(wordId || 'builtin_word'),
      wpm: Math.max(0, Math.round(wpm)),
      accuracy: Math.min(100, Math.max(0, Math.round(accuracy))),
      scoreEarned: Math.max(0, Math.round(scoreEarned))
    };

    const message = {
      type: 'EDUCINEVA_WORD_COMPLETED',
      payload
    };

    this._postToParent(message);
    this._logEvent('OUTGOING', 'EDUCINEVA_WORD_COMPLETED', payload);
    return payload;
  }

  /**
   * Report final session metrics when timer expires or campaign completes
   * @param {{ totalWords: number, avgWpm: number, overallAccuracy: number, finalScore: number }} summary
   */
  sendGameOver({ totalWords, avgWpm, overallAccuracy, finalScore }) {
    const payload = {
      totalWords: Math.max(0, Math.round(totalWords)),
      avgWpm: Math.max(0, Math.round(avgWpm)),
      overallAccuracy: Math.min(100, Math.max(0, Math.round(overallAccuracy))),
      finalScore: Math.max(0, Math.round(finalScore))
    };

    const message = {
      type: 'EDUCINEVA_GAME_OVER',
      payload
    };

    this._postToParent(message);
    this._logEvent('OUTGOING', 'EDUCINEVA_GAME_OVER', payload);
    return payload;
  }

  /**
   * Apply EDUCINEVA_INIT payload and enforce the dual-track dictionary priority rules:
   * - If custom teacher words are provided AND useBuiltInDictionary !== true, prioritize teacher words.
   * - Otherwise fall back to the built-in dictionary at the specified dictionaryLevel.
   */
  applyInitPayload(payload, fromPlatform = false) {
    this.isInitializedByPlatform = fromPlatform;

    const scene = payload.scene === 'in-class' ? 'in-class' : 'extracurricular';
    const hasTeacherWords = Array.isArray(payload.words) && payload.words.length > 0;
    const useBuiltIn = Boolean(payload.useBuiltInDictionary) || !hasTeacherWords;

    const sanitizedWords = hasTeacherWords
      ? payload.words
          .map((w, idx) => ({
            id: w.id || `w_${idx + 1}`,
            text: String(w.text || '').trim().toLowerCase().replace(/[^a-z]/g, ''),
            hint: w.hint || '',
            pinyin: w.pinyin || ''
          }))
          .filter((w) => w.text.length >= 2)
      : [];

    this.config = {
      scene,
      useBuiltInDictionary: useBuiltIn || sanitizedWords.length === 0,
      dictionaryLevel: payload.dictionaryLevel || 'Level 1',
      timeLimit: Number(payload.timeLimit) > 0 ? Number(payload.timeLimit) : 180,
      myTeam: payload.myTeam || null,
      words: sanitizedWords
    };

    this.onInitCallbacks.forEach((cb) => cb(this.config));
  }

  onInit(callback) {
    this.onInitCallbacks.push(callback);
  }

  onLog(callback) {
    this.onLogCallbacks.push(callback);
  }

  _postToParent(message) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(message, '*');
      }
      // Also post to self only for local sandbox inspector if needed, handled via _logEvent
    } catch (err) {
      console.warn('EducinevaSDK postMessage warning:', err);
    }
  }

  _logEvent(direction, type, payload) {
    const entry = {
      id: Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      time: new Date().toLocaleTimeString(),
      direction,
      type,
      payload
    };
    this.eventLog.unshift(entry);
    if (this.eventLog.length > 30) {
      this.eventLog.pop();
    }
    this.onLogCallbacks.forEach((cb) => cb(entry, this.eventLog));
  }
}

export const educinevaSDK = new EducinevaSDK();
