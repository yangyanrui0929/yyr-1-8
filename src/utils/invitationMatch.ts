import type { Story, StoryBranch, Invitation, CalcResult } from '@/types'
import { getToneData, getLocationData } from '@/data/invitations'

export function calcInvitationMatch(
  story: Story,
  branch: StoryBranch,
  invitation: Invitation | null
): CalcResult {
  if (!invitation) {
    return {
      value: 0,
      details: {},
    }
  }

  const toneData = getToneData(invitation.tone)
  const locationData = getLocationData(invitation.location)

  if (!toneData || !locationData) {
    return {
      value: 0,
      details: {},
    }
  }

  const allTags = [...story.tags, ...branch.tags]

  let matchCount = 0
  let conflictCount = 0

  for (const tag of allTags) {
    if (toneData.matchingTags.includes(tag)) {
      matchCount++
    }
    if (toneData.conflictingTags.includes(tag)) {
      conflictCount++
    }
    if (locationData.preferredTags.includes(tag)) {
      matchCount++
    }
  }

  const matchScore = Math.min(100, matchCount * 15)
  const conflictScore = Math.min(100, conflictCount * 20)

  let finalValue = 0
  if (conflictScore > matchScore) {
    finalValue = -(conflictScore - matchScore)
  } else {
    finalValue = matchScore - conflictScore
  }

  return {
    value: finalValue,
    details: {
      toneMatch: matchCount,
      toneConflict: conflictCount,
      matchScore,
      conflictScore,
    },
  }
}

export function calcInvitationReputationEffect(matchValue: number): number {
  if (matchValue >= 30) {
    return Math.round(matchValue * 0.1)
  } else if (matchValue <= -20) {
    return Math.round(matchValue * 0.15)
  }
  return 0
}

export function calcInvitationEarningsBonus(matchValue: number, baseEarnings: number): number {
  if (matchValue > 0) {
    return Math.round(baseEarnings * (matchValue / 100) * 0.3)
  }
  return 0
}
