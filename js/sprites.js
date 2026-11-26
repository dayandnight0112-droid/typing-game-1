/**
 * LexiQuest Real-Time Canvas Skeletal & Sprite Sheet Animator (v2 Calibrated)
 *
 * 1. HERO: Combines "./charater/Friendly Golden Chibi Knight.png" (1342x1172) and
 *    "./charater/Friendly golden knight sprite sheet.png" (1536x1024) at the exact 1.7565 ratio:
 *    - Seamless connected upper/lower body & limbs (zero floating hands!)
 *    - Full-size expressive eyes & mouth filling the helmet visor
 *    - Independent 60 FPS head bob, breathing torso, natural blinking, battle-cry face on attack/hurt,
 *      happy face on victory, connected sword swing, and flying Golden Slash Crescent FX!
 * 2. MONSTERS: Uses "./Monsters/*.png" facing LEFT toward the Hero in combat!
 */

export const HERO_SPRITE_SHEET_SRC = './charater/Friendly golden knight sprite sheet.png';
export const HERO_PORTRAIT_SRC = './charater/Friendly Golden Chibi Knight.png';
export const FIREBALL_SHEET_SRC = './Monsters/Fireball..png';

/**
 * Exact pixel bounding boxes measured from "Friendly golden knight sprite sheet.png" (1536x1024)
 */
export const KNIGHT_PARTS = {
  head: { x: 592, y: 8, w: 350, h: 343 },
  faceHappy: { x: 315, y: 378, w: 224, h: 132 },   // Closed-eyes happy/victory ^u^
  faceNormal: { x: 652, y: 376, w: 230, h: 138 },  // Default cute confident smile
  faceBattle: { x: 992, y: 376, w: 214, h: 148 },  // Fierce/Attack/Hurt 'o' mouth
  torso: { x: 645, y: 534, w: 231, h: 212 },
  pauldronLeft: { x: 462, y: 563, w: 137, h: 98 },
  pauldronRight: { x: 913, y: 562, w: 139, h: 99 },
  gauntletLeft: { x: 266, y: 568, w: 109, h: 135 },
  gauntletRight: { x: 1155, y: 569, w: 110, h: 135 },
  bootLeft: { x: 582, y: 743, w: 108, h: 101 },
  bootRight: { x: 827, y: 744, w: 116, h: 98 },
  sword: { x: 398, y: 883, w: 333, h: 126 },
  slashFx: { x: 896, y: 848, w: 233, h: 167 }
};

/**
 * Exact regions inside "Friendly Golden Chibi Knight.png" (1342x1172)
 * Total character bounds: minX=364, minY=166, maxX=980, maxY=1053 (616x887)
 */
const FULL_KNIGHT_BOUNDS = {
  // Complete head with helmet & big cute face
  head: { x: 360, y: 162, w: 622, h: 592 },
  // Connected torso, arms, hands, legs & boots below the helmet
  body: { x: 470, y: 705, w: 410, h: 352 }
};

/**
 * Monster Roster mapped directly to "./Monsters/*.png" sprite sheets
 * Using Left-Facing combat rows (Row 3) so monsters face the Hero on the left!
 */
export const ENEMY_ROSTER = [
  {
    id: 'skeleton_scout',
    name: 'Cursed Skeleton',
    title: 'Chapter 1: Outskirts of the Crypt',
    src: './Monsters/Skeleton..png',
    fw: 16,
    fh: 32,
    cols: 4,
    idleRow: 3,      // Facing left toward Hero!
    attackRow: 5,    // Bone toss / attack animation
    hurtRow: 3,
    scale: 4.8,
    baseHp: 60,
    baseDamage: 1.0,
    abilityName: 'Bone Slash',
    abilityDesc: 'Lunges with rusty crypt blades.',
    trait: 'Undead Scout • Weak to 4+ letter words',
    isBoss: false
  },
  {
    id: 'lava_crab',
    name: 'Magma Shell Crab',
    title: 'Chapter 1: Molten Cavern',
    src: './Monsters/Lava Crab..png',
    fw: 16,
    fh: 24,
    cols: 4,
    idleRow: 3,
    idleFrames: [1, 2, 3, 2], // Skip col 0 (closed rock) during walk so legs stay visible!
    attackRow: 4,
    hurtRow: 4,
    scale: 5.6,
    baseHp: 85,
    baseDamage: 1.0,
    abilityName: 'Molten Clamp',
    abilityDesc: 'Can petrify 1 random letter tile with cooled magma!',
    trait: 'Armored Shell • Petrifies 1 Tile',
    cursesTiles: 'lock',
    isBoss: false
  },
  {
    id: 'skeleton_mage',
    name: 'Abyssal Skeleton Mage',
    title: 'Chapter 1: Arcane Sanctum',
    src: './Monsters/Skeleton Mage..png',
    fw: 16,
    fh: 32,
    cols: 4,
    idleRow: 3,      // Facing left toward Hero!
    attackRow: 5,    // Glowing blue spell orb casting animation!
    hurtRow: 3,
    scale: 4.8,
    baseHp: 110,
    baseDamage: 1.5,
    abilityName: 'Arcane Frostbolt',
    abilityDesc: 'Channels dark magic and locks letter tiles!',
    trait: 'Spellcaster • Curses Tiles',
    cursesTiles: 'lock',
    isBoss: false
  },
  {
    id: 'shadow_boss',
    name: 'Malakor’s Shadow Brute & Serpent',
    title: 'FINAL BOSS: Throne of the Demon King',
    src: './Monsters/Shadow Brute..png',
    companionSrc: './Monsters/Serpent..png',
    fw: 16,
    fh: 32,
    cols: 4,
    idleRow: 3,      // Left-facing menacing march toward Hero
    attackRow: 7,    // Left-facing dark strike row
    hurtRow: 4,
    scale: 5.2,
    baseHp: 165,
    baseDamage: 1.5,
    abilityName: 'Abyssal Serpent Strike',
    abilityDesc: 'Commands the Royal Dragon Serpent and corrupts letter tiles!',
    trait: 'Boss • Vulnerable to Teacher Target Words & Gems',
    cursesTiles: 'lock',
    isBoss: true
  },
  {
    id: 'stone_golem',
    name: 'Ancient Stone Golem',
    title: 'Chapter 2: Forgotten Ruins',
    src: './Monsters/Stone Golem..png',
    fw: 16,
    fh: 24,
    cols: 4,
    idleRow: 3,      // Left-facing golem with outstretched claws
    attackRow: 4,
    hurtRow: 5,
    scale: 5.6,
    baseHp: 120,
    baseDamage: 1.5,
    abilityName: 'Boulder Quake',
    abilityDesc: 'Heavy stone slam that petrifies a letter tile!',
    trait: 'Golem • Petrifies 1 Tile',
    cursesTiles: 'lock',
    isBoss: false
  },
  {
    id: 'shadow_shaman',
    name: 'Masked Shadow Shaman',
    title: 'Chapter 2: Ritual Totem',
    src: './Monsters/Shadow Shaman..png',
    fw: 16,
    fh: 24,
    cols: 4,
    idleRow: 3,      // Left-facing shaman
    attackRow: 4,    // Tribal mask dance
    hurtRow: 3,
    scale: 5.5,
    baseHp: 130,
    baseDamage: 1.5,
    abilityName: 'Totem Hex',
    abilityDesc: 'Dances to cast a hex on your letter grid!',
    trait: 'Tribal Hexer • High Magic',
    cursesTiles: 'lock',
    isBoss: false
  },
  {
    id: 'ancient_mummy',
    name: 'Pharaoh Mummy',
    title: 'Chapter 2: Royal Tomb',
    src: './Monsters/Mummy..png',
    fw: 16,
    fh: 32,
    cols: 4,
    idleRow: 3,      // Left-facing outstretched arms mummy walk!
    attackRow: 3,
    hurtRow: 4,      // Crumbling bandages animation!
    scale: 4.8,
    baseHp: 140,
    baseDamage: 1.5,
    abilityName: 'Curse of the Tomb',
    abilityDesc: 'Reaches out with ancient bandages.',
    trait: 'Ancient Undead • High HP',
    isBoss: false
  },
  {
    id: 'emerald_serpent_boss',
    name: 'Leviathan Sky Serpent',
    title: 'BOSS: Sovereign of the Skies',
    src: './Monsters/Serpent..png',
    fw: 32,
    fh: 32,
    cols: 5,
    idleRow: 0,
    attackRow: 1,
    hurtRow: 2,
    scale: 4.6,
    baseHp: 185,
    baseDamage: 1.5,
    abilityName: 'Dragonfire Breath',
    abilityDesc: 'Unleashes blazing fireballs from the sky!',
    trait: 'Dragon Boss • Vulnerable to Target Words',
    cursesTiles: 'lock',
    isBoss: true
  }
];

const imageCache = new Map();
export function loadImage(src) {
  if (imageCache.has(src)) {
    return imageCache.get(src);
  }
  const promise = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      console.warn('Failed to load sprite image:', src);
      resolve(null);
    };
    img.src = src;
  });
  imageCache.set(src, promise);
  return promise;
}

/**
 * 60 FPS Calibrated Animator for the Friendly Golden Chibi Knight
 */
export class HeroSkeletalAnimator {
  constructor(containerEl) {
    this.container = containerEl;
    this.canvas = document.createElement('canvas');
    this.canvas.width = 280;
    this.canvas.height = 240;
    this.canvas.className = 'character-canvas hero-canvas';
    this.ctx = this.canvas.getContext('2d');

    this.sheetImg = null;
    this.portraitImg = null;
    this.state = 'idle'; // 'idle' | 'attack' | 'hurt' | 'victory'
    this.stateTimer = 0;
    this.startTime = performance.now();

    this._init();
  }

  async _init() {
    this.container.innerHTML = '';
    this.container.appendChild(this.canvas);

    const [sheet, portrait] = await Promise.all([
      loadImage(HERO_SPRITE_SHEET_SRC),
      loadImage(HERO_PORTRAIT_SRC)
    ]);
    this.sheetImg = sheet;
    this.portraitImg = portrait;

    this._loop();
  }

  playState(newState, durationMs = 600) {
    this.state = newState;
    this.stateTimer = performance.now() + durationMs;
  }

  _loop() {
    const now = performance.now();
    if (this.state !== 'idle' && now > this.stateTimer) {
      this.state = 'idle';
    }
    this._draw(now);
    requestAnimationFrame(() => this._loop());
  }

  _draw(now) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    if (!this.portraitImg || !this.sheetImg) return;

    const t = (now - this.startTime) / 1000;

    // Scale relative to the 1342x1172 full portrait image (char height 887 * 0.215 = ~190px tall)
    const fullS = 0.215;
    // Exact sheet-to-full ratio is 1.7565
    const sheetS = fullS * 1.7565;

    let rootX = 112;
    let groundY = 220;

    const breathY = Math.sin(t * 3.5) * 2.2;
    const headBobY = Math.sin(t * 3.5 - 0.45) * 3.2;
    let headTilt = Math.sin(t * 1.8) * 0.025;
    let swordAngle = Math.sin(t * 3.5) * 0.07 - 0.28;
    let showSlashFx = false;
    let slashProgress = 0;

    if (this.state === 'attack') {
      const rem = Math.max(0, this.stateTimer - now);
      const p = 1 - rem / 550; // 0..1
      const lunge = Math.sin(Math.min(1, p) * Math.PI);
      rootX += lunge * 48;
      groundY -= lunge * 6;
      headTilt = 0.09 * lunge;
      swordAngle = -1.15 + Math.min(1, p * 1.65) * 1.6;
      showSlashFx = p > 0.2 && p < 0.9;
      slashProgress = (p - 0.2) / 0.7;
    } else if (this.state === 'hurt') {
      const shake = Math.sin(now * 0.065) * 7;
      rootX -= 12 + shake;
      headTilt = -0.14;
      swordAngle = -0.55;
    } else if (this.state === 'victory') {
      const jump = Math.abs(Math.sin(t * 7.5)) * 13;
      groundY -= jump;
      swordAngle = -1.05 + Math.sin(t * 10) * 0.22;
    }

    // 1. Ground Shadow
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.ellipse(rootX, 222, 48, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Draw Connected Lower Body (Torso + Arms + Legs + Boots from Full Portrait)
    const bodyW = FULL_KNIGHT_BOUNDS.body.w * fullS;
    const bodyH = FULL_KNIGHT_BOUNDS.body.h * fullS;
    const bodyCenterX = rootX + 2;
    const bodyTopY = groundY - bodyH + breathY * 0.5;

    // 3. Draw Golden Broadsword anchored directly inside the Knight's Right Hand!
    // In full portrait coords, the right hand wrist is at (+142, +175) from body top-left
    const handX = bodyCenterX - bodyW * 0.5 + 345 * fullS;
    const handY = bodyTopY + 180 * fullS;

    ctx.save();
    ctx.translate(handX, handY);
    ctx.rotate(swordAngle);
    const sw = KNIGHT_PARTS.sword.w * (sheetS * 0.65);
    const sh = KNIGHT_PARTS.sword.h * (sheetS * 0.65);
    // Position hilt inside the hand so there is zero gap
    ctx.drawImage(
      this.sheetImg,
      KNIGHT_PARTS.sword.x,
      KNIGHT_PARTS.sword.y,
      KNIGHT_PARTS.sword.w,
      KNIGHT_PARTS.sword.h,
      -sw * 0.14,
      -sh * 0.52,
      sw,
      sh
    );
    ctx.restore();

    // Draw connected body over the inner sword hilt so the hand naturally grips the sword!
    ctx.drawImage(
      this.portraitImg,
      FULL_KNIGHT_BOUNDS.body.x,
      FULL_KNIGHT_BOUNDS.body.y,
      FULL_KNIGHT_BOUNDS.body.w,
      FULL_KNIGHT_BOUNDS.body.h,
      bodyCenterX - bodyW * 0.5,
      bodyTopY,
      bodyW,
      bodyH
    );

    // 4. Draw Chibi Helmeted Head (with independent bob & tilt!)
    const headCenterX = rootX;
    const headCenterY = groundY - bodyH - 44 + headBobY;

    const isBlinking = Math.floor(t * 9) % 34 === 0;
    const useAlternateFace =
      this.state === 'attack' ||
      this.state === 'hurt' ||
      this.state === 'victory' ||
      isBlinking;

    ctx.save();
    ctx.translate(headCenterX, headCenterY);
    ctx.rotate(headTilt);

    if (!useAlternateFace) {
      // Draw the artist's original full-detail head & large cute face from Friendly Golden Chibi Knight.png
      const fhw = FULL_KNIGHT_BOUNDS.head.w * fullS;
      const fhh = FULL_KNIGHT_BOUNDS.head.h * fullS;
      ctx.drawImage(
        this.portraitImg,
        FULL_KNIGHT_BOUNDS.head.x,
        FULL_KNIGHT_BOUNDS.head.y,
        FULL_KNIGHT_BOUNDS.head.w,
        FULL_KNIGHT_BOUNDS.head.h,
        -fhw * 0.5,
        -fhh * 0.5,
        fhw,
        fhh
      );
    } else {
      // Draw blank helmet head from sprite sheet at exact 1.7565 scale + large expressive face!
      const shw = KNIGHT_PARTS.head.w * sheetS;
      const shh = KNIGHT_PARTS.head.h * sheetS;
      ctx.drawImage(
        this.sheetImg,
        KNIGHT_PARTS.head.x,
        KNIGHT_PARTS.head.y,
        KNIGHT_PARTS.head.w,
        KNIGHT_PARTS.head.h,
        -shw * 0.5,
        -shh * 0.5,
        shw,
        shh
      );

      const activeFace =
        this.state === 'attack' || this.state === 'hurt'
          ? KNIGHT_PARTS.faceBattle
          : KNIGHT_PARTS.faceHappy;

      // Full-size face filling the helmet visor (0.76x of sheetS)
      const faceScale = sheetS * 0.76;
      const fw = activeFace.w * faceScale;
      const fh = activeFace.h * faceScale;
      const faceOffsetX = 41 * sheetS;
      const faceOffsetY = 74 * sheetS;

      ctx.drawImage(
        this.sheetImg,
        activeFace.x,
        activeFace.y,
        activeFace.w,
        activeFace.h,
        faceOffsetX - fw * 0.5,
        faceOffsetY - fh * 0.5,
        fw,
        fh
      );
    }
    ctx.restore();

    // 5. Golden Slash Crescent Effect on Attack!
    if (showSlashFx) {
      ctx.save();
      ctx.globalAlpha = Math.sin(slashProgress * Math.PI);
      const fxS = sheetS * (0.75 + slashProgress * 0.25);
      const fxW = KNIGHT_PARTS.slashFx.w * fxS;
      const fxH = KNIGHT_PARTS.slashFx.h * fxS;
      const fxX = rootX + 75 + slashProgress * 55;
      const fxY = groundY - 85;
      ctx.translate(fxX, fxY);
      ctx.rotate(0.12);
      ctx.drawImage(
        this.sheetImg,
        KNIGHT_PARTS.slashFx.x,
        KNIGHT_PARTS.slashFx.y,
        KNIGHT_PARTS.slashFx.w,
        KNIGHT_PARTS.slashFx.h,
        -fxW * 0.5,
        -fxH * 0.5,
        fxW,
        fxH
      );
      ctx.restore();
    }
  }
}

/**
 * Pixel-Art Sprite Sheet Animator for Monsters ("./Monsters/*.png")
 */
export class MonsterSpriteAnimator {
  constructor(containerEl) {
    this.container = containerEl;
    this.canvas = document.createElement('canvas');
    this.canvas.width = 260;
    this.canvas.height = 240;
    this.canvas.className = 'character-canvas monster-canvas';
    this.ctx = this.canvas.getContext('2d');

    this.monsterConfig = null;
    this.sheetImg = null;
    this.companionImg = null;
    this.state = 'idle'; // 'idle' | 'attack' | 'hurt'
    this.stateTimer = 0;
    this.startTime = performance.now();

    this._init();
  }

  _init() {
    this.container.innerHTML = '';
    this.container.appendChild(this.canvas);
    this._loop();
  }

  async setMonster(monsterConfig) {
    this.monsterConfig = monsterConfig;
    this.state = 'idle';
    this.sheetImg = await loadImage(monsterConfig.src);
    if (monsterConfig.companionSrc) {
      this.companionImg = await loadImage(monsterConfig.companionSrc);
    } else {
      this.companionImg = null;
    }
  }

  playState(newState, durationMs = 550) {
    this.state = newState;
    this.stateTimer = performance.now() + durationMs;
  }

  _loop() {
    const now = performance.now();
    if (this.state !== 'idle' && now > this.stateTimer) {
      this.state = 'idle';
    }
    this._draw(now);
    requestAnimationFrame(() => this._loop());
  }

  _draw(now) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    if (!this.monsterConfig || !this.sheetImg) return;

    ctx.imageSmoothingEnabled = false;

    const m = this.monsterConfig;
    const t = (now - this.startTime) / 1000;

    const cols = m.cols || 4;
    const rawStep = Math.floor(t * 6.5);
    const frameIdx = m.idleFrames
      ? m.idleFrames[rawStep % m.idleFrames.length]
      : rawStep % cols;

    let activeRow = m.idleRow !== undefined ? m.idleRow : 3;
    let offsetX = 0;
    let offsetY = Math.sin(t * 3.2) * 3;

    if (this.state === 'attack') {
      activeRow = m.attackRow !== undefined ? m.attackRow : activeRow;
      const rem = Math.max(0, this.stateTimer - now);
      const p = 1 - rem / 550;
      offsetX = -Math.sin(Math.min(1, p) * Math.PI) * 52; // Lunges left toward Hero
    } else if (this.state === 'hurt') {
      activeRow = m.hurtRow !== undefined ? m.hurtRow : activeRow;
      offsetX = 12 + Math.sin(now * 0.08) * 8;
    }

    const sx = (rawStep % cols) * m.fw;
    const finalSx = this.state === 'idle' ? frameIdx * m.fw : sx;
    const sy = activeRow * m.fh;
    const scale = m.scale || 4.8;
    const dw = m.fw * scale;
    const dh = m.fh * scale;

    const centerX = 135 + offsetX;
    const bottomY = 216 + offsetY;

    // 1. Dramatic Battle Pedestal Shadow & Magic Ring
    ctx.save();
    ctx.fillStyle = m.isBoss ? 'rgba(220, 38, 38, 0.42)' : 'rgba(0, 0, 0, 0.44)';
    ctx.beginPath();
    ctx.ellipse(centerX, 218, dw * 0.48, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = m.isBoss ? 'rgba(249, 115, 22, 0.65)' : 'rgba(168, 85, 247, 0.38)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // 2. Optional Boss Flying Companion (Serpent..png)
    if (this.companionImg) {
      const compCols = 5;
      const compFrame = Math.floor(t * 8) % compCols;
      const cScale = 3.2;
      const cw = 32 * cScale;
      const ch = 32 * cScale;
      const cx = centerX + 26 + Math.cos(t * 2.5) * 14;
      const cy = 64 + Math.sin(t * 4) * 10;
      ctx.drawImage(
        this.companionImg,
        compFrame * 32,
        0,
        32,
        32,
        cx - cw / 2,
        cy - ch / 2,
        cw,
        ch
      );
    }

    // 3. Draw Monster Sprite Frame with subtle dark outline drop-shadow to blend with HD stage
    ctx.save();
    if (this.state === 'hurt') {
      ctx.filter = 'brightness(2.3) drop-shadow(0 0 10px #ef4444)';
    } else {
      ctx.filter = 'drop-shadow(0 3px 4px rgba(0, 0, 0, 0.65))';
    }
    ctx.drawImage(
      this.sheetImg,
      finalSx,
      sy,
      m.fw,
      m.fh,
      centerX - dw / 2,
      bottomY - dh,
      dw,
      dh
    );
    ctx.restore();
  }
}
