/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GameData } from './types';

export const gameData: GameData = {
  startSceneId: 'village_edge',
  scenes: {
    village_edge: {
      id: 'village_edge',
      description: '夏至的黄昏，村庄边缘的篝火已经升起。空气中弥漫着艾草和野花的香气。今晚是库帕拉之夜，年轻人成群结队地走向森林，寻找传说中只在今晚绽放的蕨类花。',
      options: [
        { text: '跟随人群进入森林', nextScene: 'forest_entrance' },
        { text: '留在篝火旁跳舞', nextScene: 'bonfire_dance' },
      ],
    },
    bonfire_dance: {
      id: 'bonfire_dance',
      description: '手拉手围着火堆旋转，歌声在夜空中回荡。你看到一位老妇人坐在阴影里，向你招手。',
      options: [
        { text: '走向老妇人', nextScene: 'old_woman_talk' },
        { text: '继续跳舞', nextScene: 'dance_loop' },
      ],
    },
    dance_loop: {
      id: 'dance_loop',
      description: '汗水湿透了衬衫，火光映红了脸庞。你感到一种莫名的狂喜，仿佛世界只剩下这跳动的火焰。',
      options: [
        { text: '跳过火堆', nextScene: 'jump_fire' },
        { text: '停下来休息', nextScene: 'village_edge' },
      ],
    },
    jump_fire: {
      id: 'jump_fire',
      description: '你纵身一跃，火焰在脚下呼啸。当你落地时，你感到灵魂被洗涤了。',
      options: [
        { text: '现在去森林寻找蕨类花', nextScene: 'forest_entrance' },
      ],
    },
    old_woman_talk: {
      id: 'old_woman_talk',
      description: '“孩子，”老妇人低声说，“蕨类花不只是运气，它需要一颗无畏的心。拿着这根艾草，它能保护你免受水妖（Rusalka）的诱惑。”',
      options: [
        { text: '接过艾草并前往森林', nextScene: 'forest_with_herb' },
        { text: '谢绝并离开', nextScene: 'village_edge' },
      ],
    },
    forest_entrance: {
      id: 'forest_entrance',
      description: '森林里异常安静，只有偶尔传来的猫头鹰叫声。小径在月光下若隐若现，前方隐约有水声。',
      options: [
        { text: '走向河边', nextScene: 'river_bank' },
        { text: '深入密林', nextScene: 'deep_forest' },
      ],
    },
    forest_with_herb: {
      id: 'forest_with_herb',
      description: '艾草散发着强烈的苦味。你感到一种莫名的安心，即使森林的阴影似乎在蠕动。',
      options: [
        { text: '走向河边', nextScene: 'river_bank_safe' },
        { text: '深入密林', nextScene: 'deep_forest' },
      ],
    },
    river_bank: {
      id: 'river_bank',
      description: '河面上漂浮着花环，烛光摇曳。突然，一个美丽的女子从水中浮现，长发如海藻般缠绕。她向你伸出手，歌声空灵而危险。',
      options: [
        { text: '走向她', nextScene: 'rusalka_trap' },
        { text: '逃离河岸', nextScene: 'forest_entrance' },
      ],
    },
    river_bank_safe: {
      id: 'river_bank_safe',
      description: '水妖浮现出来，但当你靠近时，她闻到了艾草的味道，发出一声尖叫，沉入了水底。你在岸边的泥土中发现了一个发光的物体。',
      options: [
        { text: '捡起它', nextScene: 'fern_flower_found' },
      ],
    },
    rusalka_trap: {
      id: 'rusalka_trap',
      description: '你被她的歌声迷惑，走入了冰冷的河水。水流渐渐没过你的头顶，库帕拉之夜成为了你最后的记忆。',
      options: [
        { text: '重新开始', nextScene: 'village_edge' },
      ],
    },
    deep_forest: {
      id: 'deep_forest',
      description: '树木越来越密集，你迷失了方向。突然，在一棵古老的橡树下，一朵金色的花正在缓缓绽放，散发出耀眼的光芒。',
      options: [
        { text: '摘下蕨类花', nextScene: 'fern_flower_found' },
      ],
    },
    fern_flower_found: {
      id: 'fern_flower_found',
      description: '你握住了那朵发光的花。瞬间，森林消失了，你看到了大地的秘密，听到了万物的语言。你成为了库帕拉之夜的传奇。',
      options: [
        { text: '回到村庄', nextScene: 'ending' },
      ],
    },
    ending: {
      id: 'ending',
      description: '黎明时分，你回到了村庄。虽然花朵已经消失，但你眼中的光芒永远改变了。',
      options: [
        { text: '再次体验', nextScene: 'village_edge' },
      ],
    },
  },
};
