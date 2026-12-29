export type TraitId = 'guardian' | 'marksman' | 'arcanist';

export interface MiniTrait {
  id: TraitId;
  name: string;
  threshold: number;
  accent: 'sage' | 'coral' | 'sky';
  effect: string;
  badgeText: string;
}

export interface MiniUnitTemplate {
  id: 'bear' | 'turtle' | 'fox' | 'cat' | 'deer';
  name: string;
  role: '前排' | '后排';
  cost: number;
  traits: TraitId[];
  tagline: string;
  palette: {
    bg: string;
    border: string;
    accent: string;
  };
}

export const MINI_TRAITS: MiniTrait[] = [
  {
    id: 'guardian',
    name: '守护卫士',
    threshold: 2,
    accent: 'sage',
    effect: '前排全体获得厚厚护盾，扛伤害超稳',
    badgeText: '前排加盾',
  },
  {
    id: 'marksman',
    name: '星光射手',
    threshold: 2,
    accent: 'coral',
    effect: '后排攻速与攻击力飙升，远程点名收割',
    badgeText: '攻速暴涨',
  },
  {
    id: 'arcanist',
    name: '秘术学者',
    threshold: 2,
    accent: 'sky',
    effect: '技能伤害提升，满屏绚丽法术轰炸',
    badgeText: '法伤加成',
  },
];

export const MINI_UNITS: MiniUnitTemplate[] = [
  {
    id: 'bear',
    name: '护盾圆熊',
    role: '前排',
    cost: 1,
    traits: ['guardian'],
    tagline: '稳健坦克 · 站前面扛揍',
    palette: { bg: '#EEF7F3', border: '#6DA994', accent: '#48806D' },
  },
  {
    id: 'turtle',
    name: '铁甲小龟',
    role: '前排',
    cost: 1,
    traits: ['guardian'],
    tagline: '硬壳盾卫 · 越打越抗揍',
    palette: { bg: '#EEF7F3', border: '#6DA994', accent: '#48806D' },
  },
  {
    id: 'fox',
    name: '星弓小狐',
    role: '后排',
    cost: 1,
    traits: ['marksman'],
    tagline: '攻速射手 · 缩角落疯狂输出',
    palette: { bg: '#FDF0EE', border: '#DF867B', accent: '#B85D52' },
  },
  {
    id: 'cat',
    name: '星铃小猫',
    role: '后排',
    cost: 2,
    traits: ['marksman', 'arcanist'],
    tagline: '双羁绊小能手 · 射法双修',
    palette: { bg: '#FBF4E4', border: '#C69B4B', accent: '#9D7428' },
  },
  {
    id: 'deer',
    name: '月光小鹿',
    role: '后排',
    cost: 2,
    traits: ['arcanist'],
    tagline: '范围法师 · 开大瞬间清场',
    palette: { bg: '#EFF4FA', border: '#7A9CC6', accent: '#52749E' },
  },
];
