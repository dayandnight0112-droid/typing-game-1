/**
 * Dual-Track Dictionary & Smart 4x4 Bookworm Grid Generator
 *
 * 1. Built-in Tiered Dictionaries for Malaysian Students (Ages 7-17):
 *    - Level 1 (Junior, Ages 7-10): Gem threshold = 4 letters, Low Monster HP
 *    - Level 2 (Intermediate, Ages 11-14): Gem threshold = 5 letters, Standard Monster HP
 *    - Level 3 (Senior, Ages 15-17): Gem threshold = 6 letters, High Monster HP
 * 2. Teacher Custom Dictionary Support (injected via EDUCINEVA_INIT)
 * 3. Comprehensive General English Lexicon (Bookworm free-spelling validation)
 */

export const DIFFICULTY_LEVELS = {
  'Level 1': {
    id: 'Level 1',
    title: 'Junior Hero',
    ageBadge: 'Ages 7 - 10',
    subtitle: 'Primary (CEFR A1) • 4+ Letter Gems • Low Demon HP',
    gemThreshold: 4,
    monsterHpMultiplier: 0.72,
    enemyDamageMultiplier: 0.75,
    heroMaxHearts: 5,
    description: 'Gems spawn on 4+ letter words! Friendly monster HP for young learners.'
  },
  'Level 2': {
    id: 'Level 2',
    title: 'Intermediate Knight',
    ageBadge: 'Ages 11 - 14',
    subtitle: 'Lower Secondary (CEFR A2-B1) • 5+ Letter Gems • Balanced HP',
    gemThreshold: 5,
    monsterHpMultiplier: 1.0,
    enemyDamageMultiplier: 1.0,
    heroMaxHearts: 5,
    description: 'Classic Bookworm balance! Gems spawn on 5+ letter words.'
  },
  'Level 3': {
    id: 'Level 3',
    title: 'Senior Paladin',
    ageBadge: 'Ages 15 - 17',
    subtitle: 'Upper Secondary (CEFR B1-B2) • 6+ Letter Gems • High Demon HP',
    gemThreshold: 6,
    monsterHpMultiplier: 1.35,
    enemyDamageMultiplier: 1.25,
    heroMaxHearts: 6,
    description: 'High challenge! Fierce demons and 6+ letter Gem threshold.'
  }
};

export const LETTER_STATS = {
  a: { points: 1, dots: 1 },
  b: { points: 2, dots: 2 },
  c: { points: 2, dots: 2 },
  d: { points: 1, dots: 1 },
  e: { points: 1, dots: 1 },
  f: { points: 2, dots: 2 },
  g: { points: 2, dots: 2 },
  h: { points: 2, dots: 2 },
  i: { points: 1, dots: 1 },
  j: { points: 3, dots: 3 },
  k: { points: 2, dots: 2 },
  l: { points: 1, dots: 1 },
  m: { points: 2, dots: 2 },
  n: { points: 1, dots: 1 },
  o: { points: 1, dots: 1 },
  p: { points: 2, dots: 2 },
  q: { points: 4, dots: 3 },
  r: { points: 1, dots: 1 },
  s: { points: 1, dots: 1 },
  t: { points: 1, dots: 1 },
  u: { points: 1, dots: 1 },
  v: { points: 3, dots: 3 },
  w: { points: 2, dots: 2 },
  x: { points: 4, dots: 3 },
  y: { points: 2, dots: 2 },
  z: { points: 4, dots: 3 }
};

export const BUILTIN_DICTIONARIES = {
  'Level 1': [
    { id: 'l1_01', text: 'apple', hint: 'Crisp round red fruit (苹果)', pinyin: 'píng guǒ' },
    { id: 'l1_02', text: 'brave', hint: 'Ready to face danger with courage (勇敢)', pinyin: 'yǒng gǎn' },
    { id: 'l1_03', text: 'sword', hint: 'A hero’s sharp metal blade (宝剑)', pinyin: 'bǎo jiàn' },
    { id: 'l1_04', text: 'magic', hint: 'Mysterious power used by wizards (魔法)', pinyin: 'mó fǎ' },
    { id: 'l1_05', text: 'tiger', hint: 'Striped wild cat of Malaysia (老虎)', pinyin: 'lǎo hǔ' },
    { id: 'l1_06', text: 'water', hint: 'Clear liquid falling as rain (水)', pinyin: 'shuǐ' },
    { id: 'l1_07', text: 'flame', hint: 'Hot glowing fire (火焰)', pinyin: 'huǒ yàn' },
    { id: 'l1_08', text: 'heart', hint: 'Symbol of life and vitality (爱心/生命)', pinyin: 'ài xīn' },
    { id: 'l1_09', text: 'stone', hint: 'Hard solid mineral rock (石头)', pinyin: 'shí tou' },
    { id: 'l1_10', text: 'light', hint: 'Brightness that drives away dark (光芒)', pinyin: 'guāng máng' },
    { id: 'l1_11', text: 'cloud', hint: 'White fluffy mass in the sky (云朵)', pinyin: 'yún duǒ' },
    { id: 'l1_12', text: 'smile', hint: 'Happy expression on your face (微笑)', pinyin: 'wēi xiào' },
    { id: 'l1_13', text: 'green', hint: 'Color of leaves and grass (绿色)', pinyin: 'lǜ sè' },
    { id: 'l1_14', text: 'house', hint: 'A building where families live (房子)', pinyin: 'fáng zi' },
    { id: 'l1_15', text: 'train', hint: 'Vehicle running on railway tracks (火车)', pinyin: 'huǒ chē' },
    { id: 'l1_16', text: 'plant', hint: 'Living green thing in soil (植物)', pinyin: 'zhí wù' },
    { id: 'l1_17', text: 'dream', hint: 'Hope or story while sleeping (梦想)', pinyin: 'mèng xiǎng' },
    { id: 'l1_18', text: 'crown', hint: 'Golden headpiece of a king (皇冠)', pinyin: 'huáng guān' },
    { id: 'l1_19', text: 'river', hint: 'Natural stream of flowing water (河流)', pinyin: 'hé liú' },
    { id: 'l1_20', text: 'music', hint: 'Melody played by instruments (音乐)', pinyin: 'yīn yuè' },
    { id: 'l1_21', text: 'beach', hint: 'Sandy shore beside the sea (海滩)', pinyin: 'hǎi tān' },
    { id: 'l1_22', text: 'bread', hint: 'Baked food made from flour (面包)', pinyin: 'miàn bāo' },
    { id: 'l1_23', text: 'storm', hint: 'Heavy rain with thunder (暴风雨)', pinyin: 'bào fēng yǔ' },
    { id: 'l1_24', text: 'star', hint: 'Bright point in the night sky (星星)', pinyin: 'xīng xing' },
    { id: 'l1_25', text: 'hero', hint: 'Brave protector who fights evil (英雄)', pinyin: 'yīng xióng' },
    { id: 'l1_26', text: 'book', hint: 'Written pages bound together (书本)', pinyin: 'shū běn' },
    { id: 'l1_27', text: 'gold', hint: 'Precious yellow shiny metal (黄金)', pinyin: 'huáng jīn' },
    { id: 'l1_28', text: 'wind', hint: 'Moving air across the sky (风)', pinyin: 'fēng' }
  ],
  'Level 2': [
    { id: 'l2_01', text: 'shield', hint: 'Armor held to block enemy attacks (盾牌)', pinyin: 'dùn pái' },
    { id: 'l2_02', text: 'dragon', hint: 'Mythical winged fire-breathing beast (巨龙)', pinyin: 'jù lóng' },
    { id: 'l2_03', text: 'knight', hint: 'Armored warrior serving a kingdom (骑士)', pinyin: 'qí shì' },
    { id: 'l2_04', text: 'castle', hint: 'Large stone fortress with towers (城堡)', pinyin: 'chéng bǎo' },
    { id: 'l2_05', text: 'forest', hint: 'Dense woodland full of tall trees (森林)', pinyin: 'sēn lín' },
    { id: 'l2_06', text: 'planet', hint: 'Large world orbiting a star in space (星球)', pinyin: 'xīng qiú' },
    { id: 'l2_07', text: 'jungle', hint: 'Tropical rainforest full of wildlife (丛林)', pinyin: 'cóng lín' },
    { id: 'l2_08', text: 'potion', hint: 'Magical liquid inside a glass vial (魔药)', pinyin: 'mó yào' },
    { id: 'l2_09', text: 'wizard', hint: 'Master of arcane spells and wisdom (巫师)', pinyin: 'wū shī' },
    { id: 'l2_10', text: 'spirit', hint: 'Soul, energy, or supernatural being (精灵/精神)', pinyin: 'jīng líng' },
    { id: 'l2_11', text: 'silver', hint: 'Precious shiny gray-white metal (白银)', pinyin: 'bái yín' },
    { id: 'l2_12', text: 'danger', hint: 'The possibility of harm or injury (危险)', pinyin: 'wēi xiǎn' },
    { id: 'l2_13', text: 'bridge', hint: 'Structure built to cross a river (桥梁)', pinyin: 'qiáo liáng' },
    { id: 'l2_14', text: 'energy', hint: 'Power derived from physical resources (能量)', pinyin: 'néng liàng' },
    { id: 'l2_15', text: 'island', hint: 'Land completely surrounded by water (岛屿)', pinyin: 'dǎo yǔ' },
    { id: 'l2_16', text: 'nature', hint: 'The physical world and living things (大自然)', pinyin: 'dà zì rán' },
    { id: 'l2_17', text: 'courage', hint: 'Strength in the face of fear (勇气)', pinyin: 'yǒng qì' },
    { id: 'l2_18', text: 'victory', hint: 'Success in a battle or contest (胜利)', pinyin: 'shèng lì' },
    { id: 'l2_19', text: 'thunder', hint: 'Loud rumbling sound after lightning (雷霆)', pinyin: 'léi tíng' },
    { id: 'l2_20', text: 'diamond', hint: 'Precious sparkling clear gemstone (钻石)', pinyin: 'zuàn shí' },
    { id: 'l2_21', text: 'journey', hint: 'An act of traveling from one place to another (旅程)', pinyin: 'lǚ chéng' },
    { id: 'l2_22', text: 'ancient', hint: 'Belonging to the very distant past (远古的)', pinyin: 'yuǎn gǔ de' },
    { id: 'l2_23', text: 'monster', hint: 'Fierce imaginary creature (怪物)', pinyin: 'guài wu' },
    { id: 'l2_24', text: 'crystal', hint: 'Clear mineral that refracts magic light (水晶)', pinyin: 'shuǐ jīng' }
  ],
  'Level 3': [
    { id: 'l3_01', text: 'champion', hint: 'One who has defeated all rivals (冠军/勇士)', pinyin: 'guàn jūn' },
    { id: 'l3_02', text: 'treasure', hint: 'Chest of gold, gems, and precious relics (宝藏)', pinyin: 'bǎo zàng' },
    { id: 'l3_03', text: 'fortress', hint: 'Heavily protected military stronghold (要塞)', pinyin: 'yào sài' },
    { id: 'l3_04', text: 'guardian', hint: 'Defender who protects a sacred realm (守护者)', pinyin: 'shǒu hù zhě' },
    { id: 'l3_05', text: 'strategy', hint: 'A careful plan of action to achieve victory (策略)', pinyin: 'cè lüè' },
    { id: 'l3_06', text: 'knowledge', hint: 'Facts, information, and skills acquired (知识)', pinyin: 'zhī shi' },
    { id: 'l3_07', text: 'adventure', hint: 'An unusual and exciting daring experience (冒险)', pinyin: 'mào xiǎn' },
    { id: 'l3_08', text: 'lightning', hint: 'Powerful electrical flash from the sky (闪电)', pinyin: 'shǎn diàn' },
    { id: 'l3_09', text: 'harmony', hint: 'Peaceful agreement and balance (和谐)', pinyin: 'hé xié' },
    { id: 'l3_10', text: 'discovery', hint: 'The act of finding something new (发现)', pinyin: 'fā xiàn' },
    { id: 'l3_11', text: 'challenge', hint: 'A demanding task that tests ability (挑战)', pinyin: 'tiǎo zhàn' },
    { id: 'l3_12', text: 'education', hint: 'The process of learning and wisdom (教育)', pinyin: 'jiào yù' },
    { id: 'l3_13', text: 'brilliant', hint: 'Exceptionally clever, bright, or talented (杰出的)', pinyin: 'jié chū de' },
    { id: 'l3_14', text: 'ecosystem', hint: 'Biological community of interacting organisms (生态系统)', pinyin: 'shēng tài xì tǒng' },
    { id: 'l3_15', text: 'immortal', hint: 'Living forever; never dying or decaying (不朽的)', pinyin: 'bù xiǔ de' },
    { id: 'l3_16', text: 'labyrinth', hint: 'Complex network of winding passages (迷宫)', pinyin: 'mí gōng' },
    { id: 'l3_17', text: 'dimension', hint: 'A measurable extent or realm of reality (维度)', pinyin: 'wéi dù' },
    { id: 'l3_18', text: 'sanctuary', hint: 'A sacred place of refuge and protection (圣殿)', pinyin: 'shèng diàn' },
    { id: 'l3_19', text: 'conqueror', hint: 'One who overcomes an adversary by force (征服者)', pinyin: 'zhēng fú zhě' },
    { id: 'l3_20', text: 'phenomenon', hint: 'A remarkable observable fact or event (现象/奇迹)', pinyin: 'xiàn xiàng' }
  ]
};

const CORE_WORDS_RAW = [
  // 3-letter words
  'ace','act','add','age','ago','aid','aim','air','all','and','ant','any','ape','arc','are','arm','art','ash','ask','ate','awe','axe',
  'bad','bag','ban','bar','bat','bay','bed','bee','beg','bet','bid','big','bin','bit','bow','box','boy','bud','bug','bun','bus','but','buy',
  'cab','can','cap','car','cat','cow','cry','cup','cut','dad','dam','day','den','dew','did','die','dig','dim','dip','dog','don','dot','dry','due','dug',
  'ear','eat','egg','elm','end','era','eve','eye','fan','far','fat','fed','fee','few','fig','fin','fir','fit','fix','fly','foe','fog','for','fox','fry','fun','fur',
  'gap','gas','gem','get','gig','god','got','gum','gun','gut','guy','gym','had','ham','has','hat','hay','hem','hen','her','hid','him','hip','his','hit','hog','hop','hot','how','hub','hug','hum','hut',
  'ice','icy','ill','ink','inn','ion','ire','ivy','jab','jam','jar','jaw','jay','jet','jig','job','jog','joy','jug','keg','key','kid','kin','kit',
  'lab','lad','lag','lap','law','lay','led','leg','let','lid','lie','lip','lit','log','lot','low','mad','man','map','mar','mat','may','men','met','mid','mix','mob','mom','mop','mud','mug',
  'nab','nag','nap','net','new','nib','nod','nor','not','now','nut','oak','oar','oat','odd','ode','off','oil','old','one','opt','orb','ore','our','out','owl','own',
  'pad','pal','pan','par','pat','paw','pay','pea','peg','pen','pep','per','pet','pie','pig','pin','pit','ply','pod','pop','pot','pry','pub','pun','pup','put',
  'rad','rag','ram','ran','rap','rat','raw','ray','red','rib','rid','rig','rim','rip','rob','rod','rot','row','rub','rug','rum','run','rut','rye',
  'sad','sag','sap','sat','saw','say','sea','see','set','sew','she','shy','sin','sip','sir','sit','six','ski','sky','sly','sob','sod','son','sop','sow','soy','spa','spy','sub','sue','sum','sun','sup',
  'tab','tag','tan','tap','tar','tax','tea','ten','the','tie','tin','tip','toe','ton','too','top','tot','tow','toy','try','tub','tug','two','urn','use',
  'van','vat','vet','vie','vow','wad','wag','war','was','wax','way','web','wed','wet','who','why','wig','win','wit','woe','wok','won','woo','wry',
  'yak','yam','yap','yaw','yea','yes','yet','yew','you','zap','zen','zip','zoo',
  // 4-letter words
  'able','ache','acid','acre','aged','aide','also','amid','arch','area','army','arts','atom','aunt','auto','away',
  'baby','back','bake','ball','band','bank','bare','bark','barn','base','bath','beam','bean','bear','beat','beef','been','bell','belt','bend','best','bike','bill','bind','bird','bite','blow','blue','boat','body','boil','bold','bolt','bomb','bond','bone','book','boom','boot','bore','born','boss','both','bowl','burn','bush','busy',
  'cage','cake','call','calm','came','camp','cane','cape','card','care','cart','case','cash','cast','cave','cell','chat','chef','chin','chip','chop','city','clad','clam','clan','clap','claw','clay','clip','club','clue','coal','coat','code','coil','coin','cold','colt','comb','come','cone','cook','cool','cope','copy','cord','core','cork','corn','cost','cozy','crab','crew','crop','crow','cube','cure','curl','cute',
  'dame','damp','dare','dark','dart','dash','data','date','dawn','dead','deaf','deal','dear','debt','deck','deed','deep','deer','defy','dell','dent','deny','desk','dial','dice','diet','dime','dine','dirt','disc','dish','dive','dock','does','doll','dome','done','doom','door','dose','dove','down','drag','draw','drop','drum','dual','duck','duel','duke','dull','dump','dune','dusk','dust','duty',
  'each','earl','earn','ease','east','easy','echo','edge','edit','else','emit','epic','even','ever','evil','exam','exit',
  'face','fact','fade','fail','fair','fake','fall','fame','fang','fare','farm','fast','fate','fear','feat','feed','feel','feet','fell','felt','fern','fest','feud','file','fill','film','find','fine','fire','firm','fish','fist','five','flag','flat','flaw','fled','flew','flip','flow','foam','foil','fold','folk','fond','font','food','fool','foot','ford','fork','form','fort','foul','four','free','frog','from','fuel','full','fume','fund','fury','fuse',
  'gain','gale','game','gang','gate','gave','gaze','gear','gene','gift','girl','give','glad','glow','glue','goal','goat','gold','golf','gone','good','grab','gray','grew','grid','grim','grin','grip','grow','gulf',
  'hack','hail','hair','half','hall','halo','halt','hand','hang','hard','hare','harm','harp','hate','haul','have','hawk','haze','head','heal','heap','hear','heat','heed','heel','held','helm','help','herb','herd','here','hero','hide','high','hike','hill','hilt','hind','hint','hire','hold','hole','holy','home','hood','hook','hope','horn','host','hour','howl','huge','hull','hunt','hurt','hymn',
  'icon','idea','idle','idol','inch','into','iron','isle','item','jade','jail','jazz','jean','jest','join','joke','jolt','jump','june','jury','just',
  'keen','keep','kept','kick','kind','king','kiss','kite','knee','knew','knit','knob','knot','know',
  'lace','lack','lady','laid','lake','lamb','lamp','land','lane','last','late','lava','lawn','lazy','lead','leaf','leak','lean','leap','left','lend','lens','less','liar','life','lift','like','limb','lime','limp','line','link','lion','list','live','load','loaf','loan','lock','loft','lone','long','look','loop','lord','lose','loss','lost','loud','love','luck','lump','lung','lure','lush','lute',
  'made','maid','mail','main','make','male','mall','mane','many','mark','mars','mask','mass','mast','mate','maze','meal','mean','meat','meek','meet','melt','memo','mend','menu','mere','mesh','mess','mice','mild','mile','milk','mill','mind','mine','mint','miss','mist','mite','moan','moat','mock','mode','mold','mole','monk','mood','moon','more','moss','most','moth','move','much','mule','muse','must','mute','myth',
  'nail','name','navy','near','neat','neck','need','nest','news','next','nice','nine','node','none','noon','norm','nose','note','noun','oath','obey','odds','once','only','onto','open','oral','oven','over',
  'pace','pack','page','paid','pail','pain','pair','pale','palm','pane','park','part','pass','past','path','pave','peak','pear','peel','peer','pest','pick','pier','pike','pile','pill','pine','pink','pipe','plan','play','plea','plot','plow','plug','plum','plus','poem','poet','pole','poll','pond','pony','pool','poor','port','pose','post','pour','pray','prey','pull','pulp','pump','pure','push','quit','quiz',
  'race','rack','raft','rage','raid','rail','rain','rake','ramp','rang','rank','rare','rash','rate','rave','read','real','reap','rear','reed','reef','reel','rely','rent','rest','rice','rich','ride','rift','ring','ripe','rise','risk','rite','road','roam','roar','robe','rock','rode','role','roll','roof','room','root','rope','rose','ruin','rule','rune','rush','rust',
  'safe','sage','said','sail','sake','sale','salt','same','sand','sang','sank','save','seal','seam','seat','seed','seek','seem','seen','self','sell','send','sent','shed','ship','shoe','shop','shot','show','shut','sick','side','sigh','sign','silk','sing','sink','site','size','skin','skip','slam','slap','sled','slip','slot','slow','snap','snow','soak','soap','soar','sock','soft','soil','sold','sole','solo','some','song','soon','sore','sort','soul','soup','sour','span','spin','spot','star','stay','stem','step','stew','stir','stop','such','suit','sung','sunk','sure','swim',
  'tail','take','tale','talk','tall','tame','tank','tape','task','team','tear','tech','tell','temp','tend','tent','term','test','text','than','that','them','then','they','thin','this','thou','thus','tick','tide','tied','tier','tile','till','time','tiny','tire','toad','toil','told','toll','tomb','tone','took','tool','tops','tore','torn','toss','tour','town','trap','tray','tree','trek','trim','trio','trip','trod','true','tube','tuck','tune','turn','twin','type',
  'unit','unto','upon','urge','used','user','vain','vale','vane','vary','vase','vast','veil','vein','vent','verb','very','vest','veto','view','vine','void','volt','vote',
  'wade','wage','wait','wake','walk','wall','wand','want','ward','warm','warn','warp','wash','wasp','wave','wavy','weak','wear','weed','week','weep','weld','well','went','were','west','what','when','whip','whom','wide','wife','wild','will','wilt','wind','wine','wing','wink','wipe','wire','wise','wish','with','woke','wolf','wood','wool','word','wore','work','worm','worn','wrap','wren','writ',
  'yard','yarn','year','yell','yoga','yoke','your','zeal','zero','zest','zinc','zone','zoom',
  // 5+ letter words
  'abide','about','above','actor','acute','admit','adopt','adult','after','again','agent','agree','ahead','alarm','album','alert','alien','align','alike','alive','allow','alloy','alone','along','aloud','alpha','altar','alter','amber','amend','among','ample','angel','anger','angle','angry','ankle','apart','apple','apply','arena','argue','arise','armor','aroma','array','arrow','aside','asset','atlas','attic','audio','audit','avoid','awake','award','aware',
  'bacon','badge','badly','baker','balance','banana','bandit','banner','barrel','basket','battle','beacon','beauty','become','before','began','begin','behind','belief','belong','below','bench','berry','better','beyond','bishop','black','blade','blame','blank','blast','blaze','bleed','blend','bless','blind','blink','block','blood','bloom','blown','board','boast','bonus','boost','booth','bound','brain','brake','brand','brass','brave','bread','break','breed','brick','bride','brief','bring','brink','brisk','broad','broke','brook','broom','brown','brush','build','built','bunch','burst','buyer',
  'cabin','cable','camel','canal','candy','canoe','canon','cargo','carry','carve','catch','cause','cease','cedar','chain','chair','chalk','champ','chant','chaos','charm','chart','chase','cheap','cheat','check','cheek','cheer','chess','chest','chick','chief','child','chill','china','choir','choke','chord','chore','chose','chunk','civic','civil','claim','clamp','clash','clasp','class','clean','clear','clerk','click','cliff','climb','cling','cloak','clock','clone','close','cloth','cloud','clown','coach','coast','cobra','cocoa','color','comet','comic','coral','couch','could','count','court','cover','crack','craft','crane','crash','crate','crave','crawl','crazy','cream','creek','creep','crest','crime','crisp','cross','crowd','crown','crude','cruel','crush','crust','curve','cycle',
  'daily','dairy','daisy','dance','dealt','death','debit','debut','decay','delay','delta','demon','dense','depot','depth','devil','diary','digit','diner','dirty','ditch','diver','dizzy','dodge','doing','donor','doubt','dough','draft','drain','drake','drama','drank','drape','drawn','dread','dream','dress','dried','drift','drill','drink','drive','drone','drove','drown','dwarf','dwell','dying',
  'eager','eagle','early','earth','eight','elbow','elder','elect','elite','ember','empty','enemy','enjoy','enter','entry','equal','equip','erase','error','erupt','essay','event','every','exact','exist','extra',
  'fable','faint','fairy','faith','false','fancy','fatal','fault','favor','feast','fence','ferry','fetch','fever','fiber','field','fiery','fifth','fifty','fight','final','first','flame','flank','flare','flash','flask','fleet','flesh','flick','fling','flint','float','flock','flood','floor','flora','flour','fluid','flute','focus','force','forge','forth','forty','forum','found','frame','frank','fresh','front','frost','fruit','funny',
  'giant','given','glass','gleam','glide','globe','gloom','glory','glove','grace','grade','grain','grand','grant','grape','graph','grasp','grass','grave','great','greed','green','greet','grief','grill','grind','groan','groom','gross','group','grove','growl','grown','guard','guess','guest','guide','guild','guilt',
  'habit','happy','hardy','harsh','haste','hasty','haunt','haven','heart','heavy','hedge','hello','hence','heron','hobby','honey','honor','horse','hotel','hound','house','hover','human','humor','hurry',
  'ideal','image','imply','index','inner','input','irony','issue','ivory','jewel','joint','jolly','joust','judge','juice','jumbo','karma','kayak','knife','knock','known',
  'label','labor','lance','large','laser','later','laugh','layer','learn','lease','least','leave','ledge','legal','lemon','level','lever','light','limit','linen','liver','local','lodge','logic','loose','lorry','lotus','lover','lower','loyal','lucky','lunch','lunar','lyric',
  'magic','major','maker','manor','maple','march','marry','marsh','match','medal','media','melon','mercy','merge','merit','merry','metal','meter','might','minor','minus','model','moist','money','month','moral','motor','mount','mouse','mouth','movie','music',
  'naive','nerve','never','newly','night','noble','noise','north','novel','nurse','oasis','ocean','offer','often','olive','onion','opera','orbit','order','organ','other','ought','outer','owner',
  'paint','panel','panic','paper','party','pasta','paste','patch','pause','peace','peach','pearl','pedal','penny','perch','petal','phase','phone','photo','piano','piece','pilot','pinch','pitch','pixel','pizza','place','plain','plane','plank','plant','plate','plaza','plead','pluck','plumb','plume','point','polar','porch','pound','power','press','price','pride','prime','print','prior','prize','probe','proof','proud','prove','pulse','punch','pupil','puppy','purse',
  'queen','query','quest','quick','quiet','quilt','quite','quote','radar','radio','raise','rally','ranch','range','rapid','ratio','reach','react','ready','realm','rebel','refer','reign','relax','relay','relic','renew','reply','reset','resin','ridge','rifle','right','rigid','risen','rival','river','roast','robin','robot','rocky','rogue','roman','roost','rough','round','route','royal','ruler','rumor','rural',
  'saint','salad','salon','sandy','sauce','scale','scare','scarf','scene','scent','scope','score','scout','scrap','screw','seize','sense','serve','seven','shade','shaft','shake','shall','shame','shape','share','shark','sharp','sheep','sheer','sheet','shelf','shell','shift','shine','shirt','shock','shoot','shore','short','shout','shove','shown','shrub','sight','silly','since','sixth','sixty','skate','skill','skirt','skull','slate','sleep','slice','slide','slope','small','smart','smash','smell','smile','smoke','snack','snake','sneak','solar','solid','solve','sonic','sorry','sound','south','space','spare','spark','speak','spear','speed','spell','spend','spent','spice','spike','spine','spite','split','spoil','spoke','spoon','sport','spray','squad','stack','staff','stage','stain','stair','stake','stale','stall','stamp','stand','stare','stark','start','state','steak','steal','steam','steel','steep','steer','stern','stick','stiff','still','sting','stink','stock','stole','stone','stood','stool','stoop','store','storm','story','stout','stove','strap','straw','stray','strip','stuck','study','stuff','stump','style','sugar','suite','sunny','super','surge','swamp','swarm','swear','sweat','sweep','sweet','swell','swept','swift','swing','swiss','sword','swore','sworn',
  'table','taken','tally','taste','tasty','teach','teeth','tempo','tense','tenth','thank','theft','their','theme','there','these','thick','thief','thigh','thing','think','third','thorn','those','three','threw','throw','thumb','tiger','tight','timer','title','toast','today','token','tonic','tooth','topic','FB','torch','total','touch','tough','towel','tower','toxic','trace','track','tract','trade','trail','train','trait','tramp','trash','tread','treat','trend','trial','tribe','trick','tried','troop','trout','truck','truly','trunk','trust','truth','tulip','tumor','tunic','tutor','twice','twist',
  'ultra','uncle','under','union','unite','unity','until','upper','upset','urban','usage','usual','utter','valid','value','valve','vapor','vault','venue','verse','video','vigil','villa','vinyl','viral','virus','visit','visor','vista','vital','vivid','vocal','voice','voter','vouch','vowel',
  'wagon','waist','waste','watch','water','weary','weave','wedge','weigh','weird','whale','wheat','wheel','where','which','while','white','whole','whose','widen','widow','width','wield','world','worry','worse','worst','worth','would','wound','woven','wrath','wreck','wrist','write','wrong','wrote','yacht','yield','young','youth','zebra'
];

export class DictionaryManager {
  constructor() {
    this.validWordsSet = new Set();
    this.targetWordsMap = new Map(); // text -> { id, text, hint, pinyin, isTeacherWord }
    this.targetWordsList = [];
    this.activeLevel = 'Level 1';
    this.usingTeacherDictionary = false;
    this.targetIndex = 0;

    this._initLexicon();
  }

  _initLexicon() {
    for (const w of CORE_WORDS_RAW) {
      const clean = w.toLowerCase().trim();
      if (clean.length >= 3) {
        this.validWordsSet.add(clean);
        // Add common morphological variations so students are never penalized for plurals/past tense
        if (!clean.endsWith('s')) this.validWordsSet.add(clean + 's');
        if (clean.endsWith('e')) {
          this.validWordsSet.add(clean + 'd');
          this.validWordsSet.add(clean + 'r');
        } else {
          this.validWordsSet.add(clean + 'ed');
          this.validWordsSet.add(clean + 'ing');
        }
      }
    }

    // Add all built-in dictionary words into the general valid set
    Object.values(BUILTIN_DICTIONARIES).forEach((list) => {
      list.forEach((entry) => {
        const clean = entry.text.toLowerCase().trim();
        this.validWordsSet.add(clean);
      });
    });
  }

  /**
   * Configure dictionary based on Educineva Dual-Track rules:
   * - If custom teacher words exist and useBuiltInDictionary === false -> use Teacher words
   * - Otherwise -> use Built-in dictionary for dictionaryLevel
   */
  configure({ useBuiltInDictionary = true, dictionaryLevel = 'Level 1', words = [] }) {
    this.activeLevel = DIFFICULTY_LEVELS[dictionaryLevel] ? dictionaryLevel : 'Level 1';
    this.targetWordsMap.clear();
    this.targetWordsList = [];
    this.targetIndex = 0;

    const hasCustomWords = !useBuiltInDictionary && Array.isArray(words) && words.length > 0;
    this.usingTeacherDictionary = hasCustomWords;

    const sourceList = hasCustomWords ? words : BUILTIN_DICTIONARIES[this.activeLevel];

    sourceList.forEach((item, idx) => {
      const cleanText = String(item.text || '').toLowerCase().trim().replace(/[^a-z]/g, '');
      if (cleanText.length >= 2 && cleanText.length <= 16) {
        const wordEntry = {
          id: item.id || `w_${idx + 1}`,
          text: cleanText,
          hint: item.hint || 'Spell this target word!',
          pinyin: item.pinyin || '',
          isTeacherWord: hasCustomWords
        };
        this.targetWordsMap.set(cleanText, wordEntry);
        this.targetWordsList.push(wordEntry);
        this.validWordsSet.add(cleanText);
      }
    });

    // Shuffle target words order slightly while keeping deterministic feel
    if (this.targetWordsList.length === 0) {
      BUILTIN_DICTIONARIES['Level 1'].forEach((item) => {
        const cleanText = item.text.toLowerCase();
        this.targetWordsMap.set(cleanText, { ...item, isTeacherWord: false });
        this.targetWordsList.push({ ...item, isTeacherWord: false });
      });
    }
  }

  getDifficultyConfig() {
    return DIFFICULTY_LEVELS[this.activeLevel] || DIFFICULTY_LEVELS['Level 1'];
  }

  /**
   * Returns the current primary Target Word (for the Teacher/Quest Scroll hint)
   */
  getCurrentTargetWord() {
    if (this.targetWordsList.length === 0) return null;
    return this.targetWordsList[this.targetIndex % this.targetWordsList.length];
  }

  advanceTargetWord() {
    if (this.targetWordsList.length > 0) {
      this.targetIndex = (this.targetIndex + 1) % this.targetWordsList.length;
    }
    return this.getCurrentTargetWord();
  }

  /**
   * Validate a spelled word.
   * Returns { valid: boolean, isTargetWord: boolean, wordId: string, entry: object|null }
   */
  validateWord(word) {
    const clean = String(word || '').toLowerCase().trim();
    if (clean.length < 2) {
      return { valid: false, isTargetWord: false, wordId: null, entry: null };
    }

    // Check if it matches a Teacher or Level Target Word (allows 2+ letters if teacher defined it)
    if (this.targetWordsMap.has(clean)) {
      const entry = this.targetWordsMap.get(clean);
      return {
        valid: true,
        isTargetWord: true,
        wordId: entry.id,
        entry
      };
    }

    // Standard Bookworm free-spelling requires 3+ letters
    if (clean.length >= 3 && this.validWordsSet.has(clean)) {
      return {
        valid: true,
        isTargetWord: false,
        wordId: `free_${clean}`,
        entry: {
          id: `free_${clean}`,
          text: clean,
          hint: 'Free-Spelled Vocabulary',
          pinyin: ''
        }
      };
    }

    return { valid: false, isTargetWord: false, wordId: null, entry: null };
  }

  /**
   * Find a valid hint word that can be formed from the current 16 grid tiles
   */
  findBestWordOnGrid(tiles) {
    const availableCounts = {};
    for (const t of tiles) {
      if (!t || t.locked) continue;
      const ch = t.letter.toLowerCase();
      availableCounts[ch] = (availableCounts[ch] || 0) + 1;
    }

    const canForm = (word) => {
      const needed = {};
      for (const ch of word) {
        needed[ch] = (needed[ch] || 0) + 1;
        if ((availableCounts[ch] || 0) < needed[ch]) return false;
      }
      return true;
    };

    // First check if the current primary target word can be formed
    const currentTarget = this.getCurrentTargetWord();
    if (currentTarget && canForm(currentTarget.text)) {
      return { word: currentTarget.text, isTarget: true, hint: currentTarget.hint };
    }

    // Check any target word in pool
    for (const target of this.targetWordsList) {
      if (canForm(target.text)) {
        return { word: target.text, isTarget: true, hint: target.hint };
      }
    }

    // Otherwise find a good general English word (prefer 4-6 letters)
    let bestGeneral = null;
    for (const candidate of this.validWordsSet) {
      if (candidate.length >= 3 && candidate.length <= 7 && canForm(candidate)) {
        if (!bestGeneral || candidate.length > bestGeneral.length) {
          bestGeneral = candidate;
          if (bestGeneral.length >= 5) break;
        }
      }
    }

    return bestGeneral ? { word: bestGeneral, isTarget: false, hint: 'Bonus Word' } : null;
  }

  /**
   * Smart 4x4 Grid Letter Generator:
   * Ensures the 16 tiles ALWAYS contain all letters required to spell the current Target Word
   * plus a secondary target word or balanced vowels/consonants.
   */
  generateSmart16Letters() {
    const letters = [];
    const primary = this.getCurrentTargetWord();
    const secondary =
      this.targetWordsList.length > 1
        ? this.targetWordsList[(this.targetIndex + 1) % this.targetWordsList.length]
        : null;

    if (primary) {
      for (const ch of primary.text) {
        if (letters.length < 16) letters.push(ch);
      }
    }

    if (secondary) {
      // Add letters from secondary word that aren't already over-represented
      for (const ch of secondary.text) {
        if (letters.length < 14) {
          letters.push(ch);
        }
      }
    }

    const vowels = ['a', 'e', 'i', 'o', 'u'];
    const commonConsonants = ['r', 's', 't', 'l', 'n', 'c', 'd', 'm', 'p', 'b', 'g', 'h'];

    while (letters.length < 16) {
      const currentVowelCount = letters.filter((c) => vowels.includes(c)).length;
      if (currentVowelCount < 5) {
        letters.push(vowels[Math.floor(Math.random() * vowels.length)]);
      } else {
        letters.push(commonConsonants[Math.floor(Math.random() * commonConsonants.length)]);
      }
    }

    // Fisher-Yates shuffle so the target word letters are scattered naturally across the 4x4 board
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }

    return letters;
  }

  /**
   * Replenish N consumed tiles while ensuring the remaining board + new tiles
   * contain every letter needed for the active Target Word!
   */
  generateReplacementLetters(remainingLetters, countNeeded) {
    const existingCounts = {};
    for (const ch of remainingLetters) {
      const lower = ch.toLowerCase();
      existingCounts[lower] = (existingCounts[lower] || 0) + 1;
    }

    const newLetters = [];
    const primary = this.getCurrentTargetWord();

    if (primary) {
      const targetCounts = {};
      for (const ch of primary.text) {
        targetCounts[ch] = (targetCounts[ch] || 0) + 1;
      }

      for (const [ch, needed] of Object.entries(targetCounts)) {
        const have = existingCounts[ch] || 0;
        const missing = Math.max(0, needed - have);
        for (let k = 0; k < missing && newLetters.length < countNeeded; k++) {
          newLetters.push(ch);
          existingCounts[ch] = (existingCounts[ch] || 0) + 1;
        }
      }
    }

    const vowels = ['a', 'e', 'i', 'o', 'u'];
    const commonConsonants = ['r', 's', 't', 'l', 'n', 'c', 'd', 'm', 'p', 'f', 'w', 'y'];

    while (newLetters.length < countNeeded) {
      const totalVowels =
        remainingLetters.filter((c) => vowels.includes(c)).length +
        newLetters.filter((c) => vowels.includes(c)).length;
      if (totalVowels < 5) {
        newLetters.push(vowels[Math.floor(Math.random() * vowels.length)]);
      } else {
        newLetters.push(commonConsonants[Math.floor(Math.random() * commonConsonants.length)]);
      }
    }

    // Shuffle replacement letters
    for (let i = newLetters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newLetters[i], newLetters[j]] = [newLetters[j], newLetters[i]];
    }

    return newLetters;
  }
}

export const dictionaryManager = new DictionaryManager();
