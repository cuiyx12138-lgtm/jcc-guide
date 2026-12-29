export type ComponentId =
  | 'sword'
  | 'bow'
  | 'rod'
  | 'tear'
  | 'vest'
  | 'cloak'
  | 'belt'
  | 'glove';

export type ItemRoleTag =
  | '后排物理输出'
  | '后排法系输出'
  | '前排肉盾'
  | '战士续航'
  | '通用功能';

export interface BaseComponent {
  id: ComponentId;
  name: string;
  shortStat: string;
  tone: 'coral' | 'gold' | 'sky' | 'sage';
}

export interface CraftedItem {
  id: string;
  name: string;
  nickname: string;
  components: [ComponentId, ComponentId];
  roleTag: ItemRoleTag;
  plainDesc: string;
  beginnerTip: string;
}

export const BASE_COMPONENTS: BaseComponent[] = [
  { id: 'sword', name: '暴风大剑', shortStat: '加攻击力', tone: 'coral' },
  { id: 'bow', name: '反曲之弓', shortStat: '加攻速', tone: 'gold' },
  { id: 'rod', name: '无用大棒', shortStat: '加法强', tone: 'sky' },
  { id: 'tear', name: '女神之泪', shortStat: '加蓝量', tone: 'sky' },
  { id: 'vest', name: '锁子甲', shortStat: '加物抗', tone: 'sage' },
  { id: 'cloak', name: '负极斗篷', shortStat: '加魔抗', tone: 'sage' },
  { id: 'belt', name: '巨人腰带', shortStat: '加血量', tone: 'sage' },
  { id: 'glove', name: '暴击拳套', shortStat: '加暴击', tone: 'gold' },
];

export const CRAFTED_ITEMS: CraftedItem[] = [
  // Sword (8)
  {
    id: 'deathblade',
    name: '死亡之刃',
    nickname: '杀人剑',
    components: ['sword', 'sword'],
    roleTag: '后排物理输出',
    plainDesc: '简单粗暴地大幅提高攻击力，普攻一下顶两下。',
    beginnerTip: '物理射手缺伤害时闭眼合，完全不用动脑。',
  },
  {
    id: 'giant_slayer',
    name: '巨人杀手',
    nickname: '巨杀',
    components: ['sword', 'bow'],
    roleTag: '后排物理输出',
    plainDesc: '专打对面血厚的大肉盾，对手越肉掉血越快。',
    beginnerTip: '物理输出和法系输出都能带的万能增伤装。',
  },
  {
    id: 'gunblade',
    name: '海克斯科技枪刃',
    nickname: '科技枪',
    components: ['sword', 'rod'],
    roleTag: '后排法系输出',
    plainDesc: '造成伤害的同时，顺手帮血最少的队友回血。',
    beginnerTip: '又输出又当奶妈，打持久战特别香。',
  },
  {
    id: 'shojin',
    name: '朔极之矛',
    nickname: '青龙刀',
    components: ['sword', 'tear'],
    roleTag: '后排法系输出',
    plainDesc: '每次普攻额外回蓝，让英雄放技能的速度快一倍。',
    beginnerTip: '几乎所有靠大招打伤害的法师/技能射手首选。',
  },
  {
    id: 'edge_of_night',
    name: '夜之锋刃',
    nickname: '夜刃',
    components: ['sword', 'vest'],
    roleTag: '战士续航',
    plainDesc: '血量降到一半多时隐身一下躲掉集火，保命神装。',
    beginnerTip: '给近战刺客或战士，防止进场瞬间暴毙。',
  },
  {
    id: 'bloodthirster',
    name: '汲取剑',
    nickname: '饮血剑',
    components: ['sword', 'cloak'],
    roleTag: '战士续航',
    plainDesc: '打人就能吸血，残血时还会套一层厚厚的护盾。',
    beginnerTip: '近战输出核心神器，经常能残血反杀一片。',
  },
  {
    id: 'steraks',
    name: '斯特拉克的挑战护手',
    nickname: '血手',
    components: ['sword', 'belt'],
    roleTag: '战士续航',
    plainDesc: '半血时突然变大并加血加攻击，越打越猛。',
    beginnerTip: '前排半肉战士带上后又肉又能打。',
  },
  {
    id: 'infinity_edge',
    name: '无尽之刃',
    nickname: '无尽',
    components: ['sword', 'glove'],
    roleTag: '后排物理输出',
    plainDesc: '物理技能也能暴击，一发暴击直接把脆皮秒掉。',
    beginnerTip: '物理主 C 的招牌核心装，看到大剑+拳套直接合。',
  },

  // Bow (7)
  {
    id: 'red_buff',
    name: '红霸符',
    nickname: '红 Buff',
    components: ['bow', 'bow'],
    roleTag: '后排物理输出',
    plainDesc: '超高攻速，还附带灼烧伤害和压制对面回血。',
    beginnerTip: '对面回复能力强时做一件，克制吸血怪超好用。',
  },
  {
    id: 'guinsoo',
    name: '鬼索的狂暴之刃',
    nickname: '羊刀',
    components: ['bow', 'rod'],
    roleTag: '后排物理输出',
    plainDesc: '每普攻一下攻速就叠一层，打到后面快成机关枪。',
    beginnerTip: '新手快乐第一神器！只要玩射手流，大棒+弓直接合。',
  },
  {
    id: 'statikk_void',
    name: '斯塔缇克电刃 / 虚空之杖',
    nickname: '电刀 / 法穿棒',
    components: ['bow', 'tear'],
    roleTag: '后排法系输出',
    plainDesc: '加快普攻与回蓝，同时削弱敌方魔抗，帮全队法师打得更痛。',
    beginnerTip: '玩法系阵容时放一个在副 C 身上，全队法术伤害直接起飞。',
  },
  {
    id: 'titans',
    name: '泰坦的坚决',
    nickname: '泰坦',
    components: ['bow', 'vest'],
    roleTag: '战士续航',
    plainDesc: '挨打或打人都会叠层数，叠满后又大又肉、伤害还高。',
    beginnerTip: '近战战士配「饮血剑 + 泰坦」，经典能打能扛组合。',
  },
  {
    id: 'runaans_kraken',
    name: '卢安娜的飓风 / 海妖之怒',
    nickname: '分裂弓 / 海妖',
    components: ['bow', 'cloak'],
    roleTag: '后排物理输出',
    plainDesc: '强化持续普攻输出，越打伤害越夸张，清场效率拉满。',
    beginnerTip: '靠平 A 吃饭的物理射手带这件非常丝滑。',
  },
  {
    id: 'nashors',
    name: '纳什之牙',
    nickname: '纳什',
    components: ['bow', 'belt'],
    roleTag: '后排法系输出',
    plainDesc: '放完技能后短时间内攻速暴涨，迅速把下一次蓝条打满。',
    beginnerTip: '和「青龙刀」绝配，让法师技能连放不停。',
  },
  {
    id: 'last_whisper',
    name: '最后的轻语',
    nickname: '轻语',
    components: ['bow', 'glove'],
    roleTag: '后排物理输出',
    plainDesc: '击碎对面护甲，让前排大铁块瞬间变脆。',
    beginnerTip: '物理阵容的破甲工具装，配无尽伤害翻倍。',
  },

  // Rod (6)
  {
    id: 'rabadon',
    name: '灭世者的死亡之帽',
    nickname: '大帽',
    components: ['rod', 'rod'],
    roleTag: '后排法系输出',
    plainDesc: '简单粗暴的超高法强加成，一个大招伤害直接拉满。',
    beginnerTip: '两根大棒别犹豫，给核心法师戴上就完事。',
  },
  {
    id: 'archangel',
    name: '大天使之杖',
    nickname: '大天使',
    components: ['rod', 'tear'],
    roleTag: '后排法系输出',
    plainDesc: '战斗时间越长法强越高，拖到后期一个技能毁天灭地。',
    beginnerTip: '前排够肉时带大天使，越往后打伤害越离谱。',
  },
  {
    id: 'crownguard',
    name: '冕卫',
    nickname: '冕卫',
    components: ['rod', 'vest'],
    roleTag: '前排肉盾',
    plainDesc: '开局套个大护盾，护盾破了以后还会额外加法强。',
    beginnerTip: '开局稳血很实用，特别适合法系前排坦克。',
  },
  {
    id: 'ionic_spark',
    name: '离子火花',
    nickname: '离子',
    components: ['rod', 'cloak'],
    roleTag: '前排肉盾',
    plainDesc: '降低附近敌人的魔抗，敌人一放技能还会被电一下。',
    beginnerTip: '玩法师阵容时给前排主坦戴上，帮后排增伤超明显。',
  },
  {
    id: 'morello',
    name: '莫雷洛秘典',
    nickname: '鬼书',
    components: ['rod', 'belt'],
    roleTag: '后排法系输出',
    plainDesc: '技能命中后会持续灼烧敌人并减少对方回血效果。',
    beginnerTip: '给范围技能大的副 C 法师，一下烧对面一整排。',
  },
  {
    id: 'jeweled_gauntlet',
    name: '珠光护手',
    nickname: '法爆',
    components: ['rod', 'glove'],
    roleTag: '后排法系输出',
    plainDesc: '让法术技能也能打出暴击，清屏爆发爽感拉满。',
    beginnerTip: '法师核心三件套之一，大棒+拳套闭眼合成。',
  },

  // Tear (5)
  {
    id: 'blue_buff',
    name: '蓝霸符',
    nickname: '蓝 Buff',
    components: ['tear', 'tear'],
    roleTag: '后排法系输出',
    plainDesc: '大幅缩短蓝条、放技能几乎无缝衔接，击杀还有增伤。',
    beginnerTip: '最适合蓝条短（30~50蓝）的技能型主 C。',
  },
  {
    id: 'protectors_vow',
    name: '圣盾使的誓约',
    nickname: '冰甲',
    components: ['tear', 'vest'],
    roleTag: '前排肉盾',
    plainDesc: '开局加蓝让前排更快放出控制大招，残血还能套厚盾。',
    beginnerTip: '给有控制或大护盾技能的前排，开局秒放技能超稳。',
  },
  {
    id: 'adaptive_helm',
    name: '适应性头盔',
    nickname: '头盔',
    components: ['tear', 'cloak'],
    roleTag: '通用功能',
    plainDesc: '站前排自动加双抗，站后排自动回蓝加法强，一装两用。',
    beginnerTip: '前期不知道玩啥时合它绝不亏，前后排都能穿。',
  },
  {
    id: 'redemption',
    name: '救赎 / 振奋盔甲',
    nickname: '救赎',
    components: ['tear', 'belt'],
    roleTag: '前排肉盾',
    plainDesc: '每隔几秒给周围队友回血并减伤，团队续航小太阳。',
    beginnerTip: '前排抱团站位时，一件救赎能让全队多撑好几秒。',
  },
  {
    id: 'hand_of_justice',
    name: '正义之手',
    nickname: '正义',
    components: ['tear', 'glove'],
    roleTag: '战士续航',
    plainDesc: '既加输出又加吸血，所有输出英雄都能穿的百搭件。',
    beginnerTip: '不知道给谁补第三件装备时，正义之手几乎永远没错。',
  },

  // Vest (4)
  {
    id: 'bramble_vest',
    name: '棘刺背心',
    nickname: '反甲',
    components: ['vest', 'vest'],
    roleTag: '前排肉盾',
    plainDesc: '大幅减少暴击与物理伤害，挨打时还会反伤周围敌人。',
    beginnerTip: '对面玩物理射手多的时候，主坦必带一件。',
  },
  {
    id: 'gargoyle',
    name: '石像鬼石板甲',
    nickname: '板甲',
    components: ['vest', 'cloak'],
    roleTag: '前排肉盾',
    plainDesc: '盯着你打的敌人越多，你的护甲和魔抗就越高。',
    beginnerTip: '把带板甲的坦克单独放最前面居中，一人硬扛对面全家！',
  },
  {
    id: 'sunfire',
    name: '日炎斗篷',
    nickname: '日炎',
    components: ['vest', 'belt'],
    roleTag: '前排肉盾',
    plainDesc: '自动灼烧身边的敌人并压制回血，前期打工连胜神装。',
    beginnerTip: '前期有锁子甲+腰带直接合，帮你在前几回合轻松连胜。',
  },
  {
    id: 'steadfast_heart',
    name: '坚定之心',
    nickname: '坚定 / 减伤甲',
    components: ['vest', 'glove'],
    roleTag: '前排肉盾',
    plainDesc: '直接按百分比减少受到的所有伤害，血多时减伤更高。',
    beginnerTip: '配合狂徒加血量，坦克硬得像一堵墙。',
  },

  // Cloak (3)
  {
    id: 'dragons_claw',
    name: '巨龙之爪',
    nickname: '龙牙',
    components: ['cloak', 'cloak'],
    roleTag: '前排肉盾',
    plainDesc: '超高魔抗且持续百分比回血，法师阵容的头号克星。',
    beginnerTip: '看到对面法系多，给主坦戴上龙牙稳如泰山。',
  },
  {
    id: 'evenshroud',
    name: '薄暮法袍',
    nickname: '薄暮',
    components: ['cloak', 'belt'],
    roleTag: '前排肉盾',
    plainDesc: '自带双抗的同时削弱附近敌人护甲，帮我方物理输出破防。',
    beginnerTip: '玩物理阵容时给前排带一件，后排射手就不用单独做轻语了。',
  },
  {
    id: 'quicksilver',
    name: '水银',
    nickname: '水银',
    components: ['cloak', 'glove'],
    roleTag: '战士续航',
    plainDesc: '开局一段时间内免疫所有眩晕控制，还持续加攻速。',
    beginnerTip: '防止核心输出被对面控到死，近战主 C 特别好用。',
  },

  // Belt (2)
  {
    id: 'warmogs',
    name: '狂徒铠甲',
    nickname: '狂徒',
    components: ['belt', 'belt'],
    roleTag: '前排肉盾',
    plainDesc: '直接加一大截生命值，血条厚到对面看着绝望。',
    beginnerTip: '新手最直观的肉装！两条腰带直接合给前排。',
  },
  {
    id: 'guardbreaker',
    name: '破防者 / 强袭者的链枷',
    nickname: '破防',
    components: ['belt', 'glove'],
    roleTag: '通用功能',
    plainDesc: '攻击带护盾或暴击后大幅增伤，物理法系都能带。',
    beginnerTip: '腰带和拳套多出来时合成它，给任何输出都好用。',
  },

  // Glove (1)
  {
    id: 'thiefs_gloves',
    name: '窃贼手套',
    nickname: '偷偷',
    components: ['glove', 'glove'],
    roleTag: '通用功能',
    plainDesc: '每回合开盲盒，随机白嫖两件随机成装！',
    beginnerTip: '娱乐性和性价比都超高，给空装备的二星副 C 戴上就对了。',
  },
];

export function findCraftedItem(
  a: ComponentId,
  b: ComponentId
): CraftedItem | undefined {
  return CRAFTED_ITEMS.find(
    (item) =>
      (item.components[0] === a && item.components[1] === b) ||
      (item.components[0] === b && item.components[1] === a)
  );
}

export const TOP_BEGINNER_RECIPES: Array<{
  label: string;
  pair: [ComponentId, ComponentId];
  hint: string;
}> = [
  { label: '羊刀（射手快乐装）', pair: ['bow', 'rod'], hint: '越打越快' },
  { label: '无尽（物理暴击）', pair: ['sword', 'glove'], hint: '一发秒脆皮' },
  { label: '青龙刀（法师必带）', pair: ['sword', 'tear'], hint: '疯狂放大招' },
  { label: '狂徒（最直观肉装）', pair: ['belt', 'belt'], hint: '血条巨厚' },
  { label: '饮血剑（战士吸血）', pair: ['sword', 'cloak'], hint: '残血反杀' },
];
