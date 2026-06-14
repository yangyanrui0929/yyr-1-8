import type { InvitationLocationData, InvitationToneData } from '@/types'

export const INVITATION_LOCATIONS: InvitationLocationData[] = [
  {
    id: '书院',
    name: '书院',
    description: '饱读诗书的文人雅士聚集地',
    emoji: '📜',
    cost: 30,
    customerTypeWeights: {
      '书生': 5,
      '商贾': 1,
      '妇人': 2,
      '江湖人': 0,
      '官员': 3,
      '平民': 1,
    },
    wealthModifier: 1.2,
    generosityModifier: 1.1,
    preferredTags: ['历史', '诗词', '婉约', '才子佳人', '爱情'],
  },
  {
    id: '镖局',
    name: '镖局',
    description: '行走江湖的武林豪杰落脚处',
    emoji: '⚔️',
    cost: 25,
    customerTypeWeights: {
      '书生': 0,
      '商贾': 2,
      '妇人': 0,
      '江湖人': 6,
      '官员': 1,
      '平民': 2,
    },
    wealthModifier: 0.9,
    generosityModifier: 1.3,
    preferredTags: ['武侠', '热血', '江湖', '义气', '冒险'],
  },
  {
    id: '绣坊',
    name: '绣坊',
    description: '闺阁千金与巧手绣娘的聚集地',
    emoji: '🧵',
    cost: 35,
    customerTypeWeights: {
      '书生': 1,
      '商贾': 2,
      '妇人': 6,
      '江湖人': 0,
      '官员': 2,
      '平民': 1,
    },
    wealthModifier: 1.3,
    generosityModifier: 1.2,
    preferredTags: ['爱情', '才子佳人', '婉约', '神怪', '世情'],
  },
  {
    id: '码头',
    name: '码头',
    description: '三教九流往来的繁华港口',
    emoji: '🚢',
    cost: 20,
    customerTypeWeights: {
      '书生': 1,
      '商贾': 4,
      '妇人': 1,
      '江湖人': 3,
      '官员': 1,
      '平民': 5,
    },
    wealthModifier: 0.8,
    generosityModifier: 0.9,
    preferredTags: ['神怪', '悬疑', '冒险', '励志', '热血'],
  },
  {
    id: '衙门',
    name: '衙门',
    description: '达官显贵与公务人员的居所',
    emoji: '🏛️',
    cost: 50,
    customerTypeWeights: {
      '书生': 2,
      '商贾': 3,
      '妇人': 2,
      '江湖人': 1,
      '官员': 6,
      '平民': 0,
    },
    wealthModifier: 1.8,
    generosityModifier: 1.0,
    preferredTags: ['历史', '谋略', '官场', '世情', '讽刺'],
  },
]

export const INVITATION_TONES: InvitationToneData[] = [
  {
    id: '雅',
    name: '雅',
    description: '文风雅致，意境深远',
    emoji: '🌸',
    matchingTags: ['婉约', '诗词', '才子佳人', '爱情', '历史'],
    conflictingTags: ['热血', '江湖', '讽刺', '官场'],
  },
  {
    id: '奇',
    name: '奇',
    description: '情节离奇，引人入胜',
    emoji: '✨',
    matchingTags: ['神怪', '悬疑', '冒险', '灵异', '励志'],
    conflictingTags: ['世情', '官场', '历史'],
  },
  {
    id: '烈',
    name: '烈',
    description: '慷慨激昂，热血沸腾',
    emoji: '🔥',
    matchingTags: ['热血', '武侠', '江湖', '义气', '战争'],
    conflictingTags: ['婉约', '爱情', '神怪'],
  },
  {
    id: '讽',
    name: '讽',
    description: '针砭时弊，嬉笑怒骂',
    emoji: '🎭',
    matchingTags: ['讽刺', '官场', '世情', '谋略'],
    conflictingTags: ['爱情', '才子佳人', '婉约', '励志'],
  },
]

export function getLocationData(locationId: string): InvitationLocationData | undefined {
  return INVITATION_LOCATIONS.find((l) => l.id === locationId)
}

export function getToneData(toneId: string): InvitationToneData | undefined {
  return INVITATION_TONES.find((t) => t.id === toneId)
}
