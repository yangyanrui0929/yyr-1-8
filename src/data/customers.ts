import type { CustomerTemplate, Customer, Invitation } from '@/types'
import { getLocationData, getToneData } from '@/data/invitations'

export const CUSTOMER_TEMPLATES: CustomerTemplate[] = [
  {
    type: '书生',
    name: '书生',
    preferenceTags: ['爱情', '才子佳人', '历史', '婉约', '诗词'],
    generosity: 3,
    patience: 5,
    baseWealth: 30,
    socialInfluence: 3,
    emoji: '📚',
  },
  {
    type: '商贾',
    name: '商人',
    preferenceTags: ['历史', '谋略', '世情', '讽刺'],
    generosity: 5,
    patience: 3,
    baseWealth: 100,
    socialInfluence: 4,
    emoji: '💰',
  },
  {
    type: '妇人',
    name: '夫人',
    preferenceTags: ['爱情', '婉约', '神怪', '才子佳人'],
    generosity: 4,
    patience: 4,
    baseWealth: 50,
    socialInfluence: 3,
    emoji: '👩',
  },
  {
    type: '江湖人',
    name: '侠客',
    preferenceTags: ['武侠', '热血', '江湖', '冒险', '义气'],
    generosity: 2,
    patience: 2,
    baseWealth: 20,
    socialInfluence: 5,
    emoji: '⚔️',
  },
  {
    type: '官员',
    name: '大人',
    preferenceTags: ['历史', '谋略', '官场', '世情'],
    generosity: 5,
    patience: 3,
    baseWealth: 150,
    socialInfluence: 5,
    emoji: '🎩',
  },
  {
    type: '平民',
    name: '百姓',
    preferenceTags: ['神怪', '悬疑', '热血', '冒险', '励志'],
    generosity: 2,
    patience: 4,
    baseWealth: 15,
    socialInfluence: 2,
    emoji: '👤',
  },
]

export function generateRandomCustomers(count: number): Customer[] {
  const result: Customer[] = []
  for (let i = 0; i < count; i++) {
    const tpl = CUSTOMER_TEMPLATES[Math.floor(Math.random() * CUSTOMER_TEMPLATES.length)]
    result.push({
      id: `c-${Date.now()}-${i}`,
      type: tpl.type,
      name: `${tpl.name}${['甲', '乙', '丙', '丁', '戊', '己'][i % 6]}`,
      preferenceTags: [...tpl.preferenceTags],
      generosity: tpl.generosity + Math.floor(Math.random() * 2) - 1,
      patience: tpl.patience + Math.floor(Math.random() * 2) - 1,
      wealth: tpl.baseWealth + Math.floor(Math.random() * tpl.baseWealth * 0.5),
      socialInfluence: tpl.socialInfluence,
      seatId: null,
      satisfaction: 50,
      emoji: tpl.emoji,
    })
  }
  return result
}

function weightedRandomCustomer(weights: Record<string, number>): CustomerTemplate {
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0)
  let random = Math.random() * totalWeight
  for (const [type, weight] of Object.entries(weights)) {
    random -= weight
    if (random <= 0) {
      const tpl = CUSTOMER_TEMPLATES.find((t) => t.type === type)
      if (tpl) return tpl
    }
  }
  return CUSTOMER_TEMPLATES[Math.floor(Math.random() * CUSTOMER_TEMPLATES.length)]
}

export function generateCustomersByInvitation(count: number, invitation: Invitation): Customer[] {
  const locationData = getLocationData(invitation.location)
  const toneData = getToneData(invitation.tone)
  if (!locationData) return generateRandomCustomers(count)

  const result: Customer[] = []
  for (let i = 0; i < count; i++) {
    const tpl = weightedRandomCustomer(locationData.customerTypeWeights)

    let tags = [...tpl.preferenceTags]
    if (toneData) {
      for (const tag of toneData.matchingTags) {
        if (!tags.includes(tag) && Math.random() < 0.6) {
          tags.push(tag)
        }
      }
      for (const tag of toneData.conflictingTags) {
        const idx = tags.indexOf(tag)
        if (idx >= 0 && Math.random() < 0.4) {
          tags.splice(idx, 1)
        }
      }
    }
    for (const tag of locationData.preferredTags) {
      if (!tags.includes(tag) && Math.random() < 0.5) {
        tags.push(tag)
      }
    }

    const wealthMod = locationData.wealthModifier
    const genMod = locationData.generosityModifier

    result.push({
      id: `c-${Date.now()}-${i}`,
      type: tpl.type,
      name: `${tpl.name}${['甲', '乙', '丙', '丁', '戊', '己'][i % 6]}`,
      preferenceTags: tags,
      generosity: Math.max(1, Math.min(6, Math.round(tpl.generosity * genMod + Math.floor(Math.random() * 2) - 1))),
      patience: tpl.patience + Math.floor(Math.random() * 2) - 1,
      wealth: Math.round(tpl.baseWealth * wealthMod + Math.floor(Math.random() * tpl.baseWealth * wealthMod * 0.5)),
      socialInfluence: tpl.socialInfluence,
      seatId: null,
      satisfaction: 50,
      emoji: tpl.emoji,
    })
  }
  return result
}
