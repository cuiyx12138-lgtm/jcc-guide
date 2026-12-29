export interface ArchetypeComp {
  id: string;
  name: string;
  subtitle: string;
  difficulty: 1 | 2 | 3;
  vibeTag: string;
  accent: 'coral' | 'sky' | 'gold';
  frontlineRatio: string;
  backlineRatio: string;
  coreTraitsHint: string;
  carryItems: string[];
  tankItems: string[];
  threeSteps: [string, string, string];
  whyFun: string;
}

/**
 * 赛季专属阵容扩展接口：
 * 后续想加入当前特定赛季的精确英雄阵容时，只需在 SEASON_SPECIFIC_COMPS 中追加条目，
 * 界面会自动展示「当前赛季精选」切换标签，无需改动任何组件代码。
 */
export interface SeasonSpecificComp {
  seasonLabel: string;
  name: string;
  units: string[];
  carry: string;
  coreItems: string[];
  notes: string;
}

export const IN_GAME_AUTO_APPLY_STEPS = [
  {
    step: '01',
    title: '点开「阵容推荐」',
    desc: '进入游戏大厅或对局左上角，都能看到官方内置的「阵容推荐」按钮，完全免费自带。',
  },
  {
    step: '02',
    title: '挑一套标着「新手 / 简单」的点应用',
    desc: '不用自己背英雄名字，优先选带绿色“简单”或“推荐”标签的阵容，点击一键应用。',
  },
  {
    step: '03',
    title: '对局里看到「发光标牌」直接买',
    desc: '应用成功后，商店刷出阵容里的棋子会自动套上金光推荐框，照着发光的买就不会迷路！',
  },
];

export const ARCHETYPE_COMPS: ArchetypeComp[] = [
  {
    id: 'front-back-marksman',
    name: '前排硬坦 + 后排射手',
    subtitle: '最经典、最符合直觉的「稳健万金油」公式',
    difficulty: 1,
    vibeTag: '零基础首选',
    accent: 'coral',
    frontlineRatio: '4 个前排扛伤',
    backlineRatio: '3~4 个后排输出',
    coreTraitsHint: '前排选「护卫 / 重装 / 斗士」+ 后排选「射手 / 狙神」',
    carryItems: ['羊刀（弓+棒）', '无尽（剑+拳）', '轻语（弓+拳）'],
    tankItems: ['狂徒（腰+腰）', '板甲（甲+篷）', '反甲 / 龙牙'],
    threeSteps: [
      '前排一字排开顶在第一排，脆皮射手全部缩在最后一排左右角落。',
      '物理攻速装备集中给最贵、星级最高的那一个射手（叫主 C）。',
      '攒到 50 金币吃满利息，慢慢升人口凑齐高阶前排与射手羁绊即可。',
    ],
    whyFun: '分工像打仗一样清晰：前面肉盾纹丝不动，后面射手叠满羊刀机关枪扫射，极其稳健。',
  },
  {
    id: 'mage-burst',
    name: '法系技能轰炸流',
    subtitle: '满屏绚丽特效、一个大招融化对面的解压流派',
    difficulty: 1,
    vibeTag: '特效党最爱',
    accent: 'sky',
    frontlineRatio: '3~4 个前排保驾',
    backlineRatio: '4 个法系轮流开大',
    coreTraitsHint: '前排选「护卫 / 圣盾」+ 后排选「法师 / 星守 / 学者」',
    carryItems: ['青龙刀（剑+泪）', '法爆（棒+拳）', '大帽 / 纳什'],
    tankItems: ['离子火花（棒+篷）', '狂徒（腰+腰）', '救赎（泪+腰）'],
    threeSteps: [
      '前期爆出大棒、女神泪比较多时，毫不犹豫转法系阵容。',
      '给核心法师合出「青龙刀 + 法爆」，保证蓝条回得快、技能能暴击。',
      '给前排主坦补一件「离子火花」减对面魔抗，后排开大直接满屏清场！',
    ],
    whyFun: '蓝条一满全屏流星雨或光束扫过去，对面血条瞬间蒸发，视觉解压感拉满。',
  },
  {
    id: 'low-cost-3star',
    name: '低费追三星爽局流',
    subtitle: '不急着升人口，专心把低价小棋子合成金光闪闪的三星大佬',
    difficulty: 2,
    vibeTag: '抽卡最上头',
    accent: 'gold',
    frontlineRatio: '低费核心前排追三',
    backlineRatio: '低费核心输出追三',
    coreTraitsHint: '开局商店一直给你发同几张 1~2 费牌时，顺势直接玩',
    carryItems: ['饮血剑（剑+篷）', '泰坦（弓+甲）', '羊刀 / 无尽'],
    tankItems: ['日炎（甲+腰）', '板甲（甲+篷）', '坚定之心'],
    threeSteps: [
      '前期先别急着点“升级”，因为 5~6 人口时商店刷出 1~2 费卡的概率最高。',
      '攒够 50 金币后，每回合只用多出来的钱点“刷新”，专门搜同一个核心英雄。',
      '凑满 9 张同款（3 个二星 → 1 个三星金卡）后战力暴涨，一路横扫！',
    ],
    whyFun: '特别像打麻将专心做清一色自摸，凑出第一个三星金卡时全棋盘都在发光，成就感爆棚。',
  },
];

export const SEASON_SPECIFIC_COMPS: SeasonSpecificComp[] = [];
