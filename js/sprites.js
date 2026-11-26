/**
 * LexiQuest Real-Time Canvas Skeletal & Sprite Sheet Animator
 *
 * 1. HERO: Uses "./charater/Friendly golden knight sprite sheet.png" (1536x1024)
 *    - Multi-part 60 FPS skeletal animation (Helmet Head, 3 Swappable Faces with auto-blink,
 *      Torso, Left/Right Pauldrons, Left/Right Gauntlets, Left/Right Boots, Golden Broadsword,
 *      and Golden Slash Crescent FX!)
 * 2. MONSTERS: Uses the pixel-art sprite sheets in "./Monsters/*.png"
 *    - Crisp nearest-neighbor scaling, frame-by-frame idle/walk, attack/cast animations,
 *      and "./Monsters/Fireball..png" projectile effects!
 */

export const HERO_SPRITE_SHEET_SRC = './charater/Friendly golden knight sprite sheet.png';
export const HERO_PORTRAIT_SRC = './charater/Friendly Golden Chibi Knight.png';
export const FIREBALL_SHEET_SRC = './Monsters/Fireball..png';

/**
 * Exact pixel bounding boxes measured from "Friendly golden knight sprite sheet.png" (1536x1024)
 */
export const KNIGHT_PARTS = {
  head: { x: 592, y: 8, w: 350, h: 343 },
  // 3 facial expressions (eyebrows + eyes + nose + mouth)
  faceHappy: { x: 315, y: 378, w: 224, h: 132 },   // Left: Closed-eyes happy/victory ^u^
  faceNormal: { x: 652, y: 376, w: 230, h: 138 },  // Center: Default cute confident smile
  faceBattle: { x: 992, y: 376, w: 214, h: 148 },  // Right: Fierce/Attack/Hurt 'o' mouth
  // Body & limbs
  torso: { x: 645, y: 534, w: 231, h: 212 },
  pauldronLeft: { x: 462, y: 563, w: 137, h: 98 },
  pauldronRight: { x: 913, y: 562, w: 139, h: 99 },
  gauntletLeft: { x: 266, y: 568, w: 109, h: 135 },
  gauntletRight: { x: 1155, y: 569, w: 110, h: 135 },
  bootLeft: { x: 582, y: 743, w: 108, h: 101 },
  bootRight: { x: 827, y: 744, w: 116, h: 98 },
  // Weapons & FX
  sword: { x: 398, y: 883, w: 333, h: 126 },
  slashFx: { x: 896, y: 848, w: 233, h: 167 }
};

/**
 * Monster Roster mapped directly to "./Monsters/*.png" sprite sheets
 * Each monster defines its sprite sheet path, frame dimensions (fw x fh),
 * and row indices for idle (facing hero / front), attack, and hurt/defeat.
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
    idleRow: 0,      // Front menacing march
    walkLeftRow: 3,  // Facing left toward Hero
    attackRow: 5,    // Bone toss / lunge row
    hurtRow: 4,
    scale: 4.8,
    baseHp: 60,
    baseDamage: 1.0,
    abilityName: 'Bone Slash',
    abilityDesc: 'Strikes with rusty crypt blades.',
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
    idleRow: 0,
    walkLeftRow: 3,
    attackRow: 4,
    hurtRow: 4,
    scale: 5.5,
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
    idleRow: 0,
    walkLeftRow: 3,
    attackRow: 5, // Glowing blue spell orb casting animation!
    hurtRow: 4,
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
    companionSrc: './Monsters/Serpent..png', // Flying Dragon Serpent companion!
    fw: 16,
    fh: 32,
    cols: 4,
    idleRow: 4,     // Fierce grinning front stance
    walkLeftRow: 3,
    attackRow: 5,
    hurtRow: 3,
    scale: 5.2,
    baseHp: 165,
    baseDamage: 1.5,
    abilityName: 'Abyssal Serpent Strike',
    abilityDesc: 'Commands the Royal Dragon Serpent and corrupts letter tiles!',
    trait: 'Boss • Vulnerable to Teacher Target Words & Gems',
    cursesTiles: 'lock',
    isBoss: true
  },
  // Encore / Wave 2+ Monsters from ./Monsters/ folder for endless replayability!
  {
    id: 'stone_golem',
    name: 'Ancient Stone Golem',
    title: 'Chapter 2: Forgotten Ruins',
    src: './Monsters/Stone Golem..png',
    fw: 16,
    fh: 24,
    cols: 4,
    idleRow: 0,
    walkLeftRow: 3,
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
    idleRow: 0,
    walkLeftRow: 3,
    attackRow: 4,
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
    idleRow: 0,
    walkLeftRow: 3,
    attackRow: 3,
    hurtRow: 4, // Crumbling bandages animation!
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
    walkLeftRow: 1,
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

/**
 * Image Cache Helper
 */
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
 * 60 FPS Modular Skeletal Animator for the Friendly Golden Chibi Knight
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
    this.rafId = null;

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

  /**
   * Trigger an animation state ('attack', 'hurt', 'victory', 'idle')
   */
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
    this.rafId = requestAnimationFrame(() => this._loop());
  }

  _drawPart(part, dx, dy, scale = 1, rotationRad = 0, pivotX = 0.5, pivotY = 0.5) {
    if (!this.sheetImg || !part) return;
    const ctx = this.ctx;
    const dw = part.w * scale;
    const dh = part.h * scale;

    ctx.save();
    ctx.translate(dx, dy);
    if (rotationRad !== 0) {
      ctx.rotate(rotationRad);
    }
    ctx.drawImage(
      this.sheetImg,
      part.x,
      part.y,
      part.w,
      part.h,
      -dw * pivotX,
      -dh * pivotY,
      dw,
      dh
    );
    ctx.restore();
  }

  _draw(now) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    if (!this.sheetImg) return;

    const t = (now - this.startTime) / 1000;

    // Exact Chibi proportions matching "Friendly Golden Chibi Knight.png":
    // Body parts scale = 0.26, Big Chibi Head scale = 0.375
    const bodyS = 0.26;
    const headS = 0.375;

    let rootX = 115;
    let rootY = 156;

    // Smooth 60fps breathing & idle motion
    const breathY = Math.sin(t * 3.5) * 2.5;
    const headBobY = Math.sin(t * 3.5 - 0.4) * 3.2;
    let headTilt = Math.sin(t * 1.8) * 0.025;
    let swordAngle = Math.sin(t * 3.5) * 0.08 - 0.22;
    let leftArmAngle = Math.sin(t * 3.5) * 0.06;
    let showSlashFx = false;
    let slashProgress = 0;

    if (this.state === 'attack') {
      const rem = Math.max(0, this.stateTimer - now);
      const p = 1 - rem / 550; // 0..1
      const lunge = Math.sin(Math.min(1, p) * Math.PI);
      rootX += lunge * 46;
      rootY -= lunge * 8;
      headTilt = 0.1 * lunge;
      swordAngle = -1.15 + Math.min(1, p * 1.65) * 1.65;
      showSlashFx = p > 0.2 && p < 0.9;
      slashProgress = (p - 0.2) / 0.7;
    } else if (this.state === 'hurt') {
      const shake = Math.sin(now * 0.06) * 7;
      rootX -= 12 + shake;
      headTilt = -0.15;
      swordAngle = -0.55;
    } else if (this.state === 'victory') {
      const jump = Math.abs(Math.sin(t * 7)) * 12;
      rootY -= jump;
      swordAngle = -1.05 + Math.sin(t * 10) * 0.22;
    }

    // 1. Ground Shadow
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.40)';
    ctx.beginPath();
    ctx.ellipse(rootX, 222, 48, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Boots (Planted below torso tassets)
    const bootStep = this.state === 'attack' ? 7 : 0;
    this._drawPart(KNIGHT_PARTS.bootLeft, rootX - 16 - bootStep * 0.3, 206, bodyS);
    this._drawPart(KNIGHT_PARTS.bootRight, rootX + 18 + bootStep, 206, bodyS);

    // 3. Back Sword Arm (Viewer's Right — facing the monster)
    const rightShoulderX = rootX + 26;
    const rightShoulderY = rootY + 6 + breathY;

    ctx.save();
    ctx.translate(rightShoulderX, rightShoulderY);
    ctx.rotate(swordAngle);
    // Golden Broadsword extending forward from hand
    this._drawPart(KNIGHT_PARTS.sword, 48, 14, bodyS * 1.15, 0.06, 0.18, 0.5);
    // Right Gauntlet gripping hilt
    this._drawPart(KNIGHT_PARTS.gauntletRight, 14, 16, bodyS * 0.96, -0.15, 0.5, 0.5);
    ctx.restore();

    // Right Pauldron (Shoulder Pad)
    this._drawPart(
      KNIGHT_PARTS.pauldronRight,
      rightShoulderX - 2,
      rightShoulderY - 4,
      bodyS,
      swordAngle * 0.3
    );

    // 4. Torso Armor (Chestplate + Tassets)
    this._drawPart(KNIGHT_PARTS.torso, rootX + 2, rootY + 18 + breathY, bodyS);

    // 5. Front Arm (Viewer's Left — Pauldron & Gauntlet)
    const leftShoulderX = rootX - 25;
    const leftShoulderY = rootY + 7 + breathY;
    this._drawPart(
      KNIGHT_PARTS.gauntletLeft,
      leftShoulderX - 7,
      leftShoulderY + 17,
      bodyS * 0.96,
      leftArmAngle
    );
    this._drawPart(
      KNIGHT_PARTS.pauldronLeft,
      leftShoulderX + 2,
      leftShoulderY - 4,
      bodyS,
      leftArmAngle * 0.4
    );

    // 6. Chibi Helmeted Head + Swappable Face Expression in Head Local Space!
    const headX = rootX + 1;
    const headY = rootY - 44 + headBobY;

    let activeFace = KNIGHT_PARTS.faceNormal;
    const isBlinking = Math.floor(t * 9) % 32 === 0;
    if (this.state === 'attack' || this.state === 'hurt') {
      activeFace = KNIGHT_PARTS.faceBattle;
    } else if (this.state === 'victory' || isBlinking) {
      activeFace = KNIGHT_PARTS.faceHappy;
    }

    ctx.save();
    ctx.translate(headX, headY);
    ctx.rotate(headTilt);

    // Draw Helmet Head centered at (0, 0)
    const hw = KNIGHT_PARTS.head.w * headS;
    const hh = KNIGHT_PARTS.head.h * headS;
    ctx.drawImage(
      this.sheetImg,
      KNIGHT_PARTS.head.x,
      KNIGHT_PARTS.head.y,
      KNIGHT_PARTS.head.w,
      KNIGHT_PARTS.head.h,
      -hw * 0.5,
      -hh * 0.5,
      hw,
      hh
    );

    // Draw Facial Expression inside the exact helmet face opening (+36, +82 in unscaled head coords)
    const faceScale = headS * 0.64;
    const fw = activeFace.w * faceScale;
    const fh = activeFace.h * faceScale;
    const faceOffsetX = 36 * headS;
    const faceOffsetY = 82 * headS;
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
    ctx.restore();

    // 7. Golden Slash Crescent Effect on Attack!
    if (showSlashFx) {
      ctx.save();
      ctx.globalAlpha = Math.sin(slashProgress * Math.PI);
      this._drawPart(
        KNIGHT_PARTS.slashFx,
        rootX + 82 + slashProgress * 48,
        rootY - 12,
        bodyS * (1.25 + slashProgress * 0.4),
        0.12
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

    // Enable crisp pixel-art rendering!
    ctx.imageSmoothingEnabled = false;

    const m = this.monsterConfig;
    const t = (now - this.startTime) / 1000;

    // 6.5 FPS classic RPG sprite frame stepping
    const cols = m.cols || 4;
    const frameIdx = Math.floor(t * 6.5) % cols;

    let activeRow = m.idleRow || 0;
    let offsetX = 0;
    let offsetY = Math.sin(t * 3.2) * 3;

    if (this.state === 'attack') {
      activeRow = m.attackRow !== undefined ? m.attackRow : m.walkLeftRow || 0;
      const rem = Math.max(0, this.stateTimer - now);
      const p = 1 - rem / 550;
      offsetX = -Math.sin(Math.min(1, p) * Math.PI) * 48; // Lunges left toward Hero
    } else if (this.state === 'hurt') {
      activeRow = m.hurtRow !== undefined ? m.hurtRow : m.idleRow || 0;
      offsetX = 10 + Math.sin(now * 0.08) * 8;
    }

    const sx = frameIdx * m.fw;
    const sy = activeRow * m.fh;
    const scale = m.scale || 4.8;
    const dw = m.fw * scale;
    const dh = m.fh * scale;

    const centerX = 135 + offsetX;
    const bottomY = 216 + offsetY;

    // 1. Ground Shadow
    ctx.save();
    ctx.fillStyle = m.isBoss ? 'rgba(220, 38, 38, 0.38)' : 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.ellipse(centerX, 218, dw * 0.45, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Optional Boss Flying Companion (Serpent..png)
    if (this.companionImg) {
      const compCols = 5;
      const compFrame = Math.floor(t * 8) % compCols;
      const cScale = 3.2;
      const cw = 32 * cScale;
      const ch = 32 * cScale;
      const cx = centerX + 26 + Math.cos(t * 2.5) * 14;
      const cy = 62 + Math.sin(t * 4) * 10;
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

    // 3. Draw Monster Sprite Frame
    ctx.save();
    if (this.state === 'hurt') {
      ctx.filter = 'brightness(2.2) drop-shadow(0 0 10px #ef4444)';
    }
    ctx.drawImage(
      this.sheetImg,
      sx,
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
