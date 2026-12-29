export type SlangCategory = '全部' | '抽卡经济' | '战局结果' | '装备阵容';

export interface SlangCard {
  id: string;
  term: string;
  category: Exclude<SlangCategory, '全部'>;
  shortHook: string;
  plainMeaning: string;
  voiceExample: string;
  accent: 'gold' | 'coral' | 'sage' | 'sky';
}

export const SLANG_CATEGORIES: SlangCategory[] = [
  '全部',
  '抽卡经济',
  '战局结果',
  '装备阵容',
];

export const SLANG_CARDS: SlangCard[] = [
  {
    id: 'd-pai',
    term: 'D 牌',
    category: '抽卡经济',
    shortHook: '开麦最高频的动词',
    plainMeaning: '花 2 金币点一下“刷新商店”换一批新棋子（因为端游刷新快捷键是键盘 D 键）。',
    voiceExample: '“别忍了，快 D 两下找个二星稳住！”',
    accent: 'gold',
  },
  {
    id: 'chi-li-xi',
    term: '吃利息',
    category: '抽卡经济',
    shortHook: '攒钱白嫖的秘诀',
    plainMeaning: '手里每存满 10 金币，下回合白送 1 金币，存到 50 金币封顶（每回合白拿 5 块）。',
    voiceExample: '“留够 30 块钱吃 3 块利息，剩下的再花。”',
    accent: 'sage',
  },
  {
    id: 'la-ren-kou',
    term: '拉人口 / 升本',
    category: '抽卡经济',
    shortHook: '扩大队伍人数',
    plainMeaning: '花金币买经验值提升等级，每升 1 级就能在棋盘上多放 1 个棋子，还能刷出更贵的强力卡。',
    voiceExample: '“咱们钱够了，可以拉 7 人口再多上一个前排。”',
    accent: 'sky',
  },
  {
    id: 'zhui-san',
    term: '追三',
    category: '装备阵容',
    shortHook: '金铲铲最解压的瞬间',
    plainMeaning: '凑齐 9 张一样的棋子（3 个一星合二星，3 个二星合三星），升成超大号金卡碾压全场。',
    voiceExample: '“你场上已经有 7 张了，再找两张就能追三啦！”',
    accent: 'gold',
  },
  {
    id: 'chi-ji',
    term: '吃鸡 / 吃分',
    category: '战局结果',
    shortHook: '赢了怎么喊？',
    plainMeaning: '8 个人里拿第 1 名叫「吃鸡」；进前 4 名都算胜利加分，统称「吃分」。新手进前四就很厉害啦！',
    voiceExample: '“稳住稳住，这把咱俩稳吃分，冲一下吃鸡！”',
    accent: 'coral',
  },
  {
    id: 'lao-ba',
    term: '老八 / 速八',
    category: '战局结果',
    shortHook: '幽默自嘲专用词',
    plainMeaning: '8 个人里第一个被淘汰拿第 8 名。不用怕，每个大佬都当过无数次老八，下一把更快开始！',
    voiceExample: '“这把牌太不胡了，差点喜提老八哈哈哈。”',
    accent: 'coral',
  },
  {
    id: 'suo-xue',
    term: '锁血',
    category: '战局结果',
    shortHook: '绝境翻盘信号',
    plainMeaning: '前期掉了很多血，但阵容突然成型开始连胜，血条稳稳停住不再掉了。',
    voiceExample: '“二星主 C 来了！咱俩终于锁血啦！”',
    accent: 'sage',
  },
  {
    id: 'tian-hu',
    term: '天胡',
    category: '战局结果',
    shortHook: '欧皇附体时刻',
    plainMeaning: '运气好到离谱，要啥牌来啥牌、要啥装备爆啥装备，开局一路平推。',
    voiceExample: '“天胡开局！刚开场就白嫖了一个二星！”',
    accent: 'gold',
  },
  {
    id: 'da-gong-zai',
    term: '打工仔',
    category: '装备阵容',
    shortHook: '前期临时替补',
    plainMeaning: '前期先帮你穿好装备过渡、保住血量的便宜棋子，等后面抽到真正的大哥再卖掉把装备换过去。',
    voiceExample: '“先把羊刀给这个一费射手打工，待会换给大哥。”',
    accent: 'sky',
  },
  {
    id: 'ni-kou',
    term: '妮蔻（英雄复制器）',
    category: '装备阵容',
    shortHook: '万能补牌神器',
    plainMeaning: '一种蓝色/金色小道具，拖到棋子身上能直接变出一张一模一样的分身，用来差 1 张合二星/三星巨爽！',
    voiceExample: '“包里有个妮蔻，直接捏给主 C 合二星！”',
    accent: 'sky',
  },
  {
    id: 'xuan-xiu',
    term: '选秀',
    category: '抽卡经济',
    shortHook: '中间转盘抢装备',
    plainMeaning: '每隔几回合大家会被传到中间大圆盘，按血量从低到高依次跑去撞自己想要的棋子和散件装备。',
    voiceExample: '“选秀优先抢带反曲弓或大剑的棋子！”',
    accent: 'coral',
  },
  {
    id: 'hai-ke-si',
    term: '海克斯 / 强化符文',
    category: '装备阵容',
    shortHook: '每局 3 次三选一 Buff',
    plainMeaning: '对局里会出现 3 次「三选一」金色卡牌，可以选给全队加属性、送钱或送装备的超强增益。',
    voiceExample: '“这个彩色强化直接送装备，新手闭眼选它！”',
    accent: 'sage',
  },
];
