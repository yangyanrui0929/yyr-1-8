import { useState } from 'react'
import { Mail, Send, Check } from 'lucide-react'
import { useGameStore } from '@/store/useGameStore'
import { INVITATION_LOCATIONS, INVITATION_TONES } from '@/data/invitations'
import type { InvitationLocation, InvitationTone } from '@/types'

const typeLabels: Record<string, string> = {
  '书生': '文人',
  '商贾': '商人',
  '妇人': '女眷',
  '江湖人': '武人',
  '官员': '官员',
  '平民': '百姓',
}

export default function InvitationPanel() {
  const { gold, invitation, sendInvitation } = useGameStore()
  const [selectedLocation, setSelectedLocation] = useState<InvitationLocation | null>(null)
  const [selectedTone, setSelectedTone] = useState<InvitationTone | null>(null)

  const locationData = selectedLocation ? INVITATION_LOCATIONS.find((l) => l.id === selectedLocation) : null
  const toneData = selectedTone ? INVITATION_TONES.find((t) => t.id === selectedTone) : null

  const canSend = selectedLocation && selectedTone && locationData && gold >= locationData.cost && !invitation

  const handleSend = () => {
    if (!selectedLocation || !selectedTone || !canSend) return
    sendInvitation(selectedLocation, selectedTone)
    setSelectedLocation(null)
    setSelectedTone(null)
  }

  const getTopTypes = (weights: Record<string, number>) => {
    return Object.entries(weights)
      .filter(([_, w]) => w > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([type]) => typeLabels[type] || type)
  }

  if (invitation) {
    const invLoc = INVITATION_LOCATIONS.find((l) => l.id === invitation.location)
    const invTone = INVITATION_TONES.find((t) => t.id === invitation.tone)
    return (
      <div className="scroll-panel">
        <h2 className="text-2xl font-brush text-sandal mb-2 flex items-center gap-2">
          <Mail className="w-6 h-6" /> 请帖投放
        </h2>
        <div className="card-ancient bg-tea/10 border-2 border-tea">
          <div className="flex items-center gap-3 mb-3">
            <Check className="w-8 h-8 text-tea" />
            <div>
              <div className="font-song font-semibold text-ink">请帖已送出</div>
              <div className="text-sm text-ink-light">静待宾客盈门</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-paper-dark/50 rounded-lg p-3">
              <div className="text-xs text-ink-light mb-1">送往</div>
              <div className="flex items-center gap-2">
                <span className="text-xl">{invLoc?.emoji}</span>
                <span className="font-song font-semibold">{invLoc?.name}</span>
              </div>
            </div>
            <div className="bg-paper-dark/50 rounded-lg p-3">
              <div className="text-xs text-ink-light mb-1">文风</div>
              <div className="flex items-center gap-2">
                <span className="text-xl">{invTone?.emoji}</span>
                <span className="font-song font-semibold">「{invTone?.name}」</span>
              </div>
            </div>
          </div>
          <div className="mt-3 text-sm text-ink-light">
            <p>预计吸引：{invLoc ? getTopTypes(invLoc.customerTypeWeights).join('、') : ''}等客群</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="scroll-panel">
      <h2 className="text-2xl font-brush text-sandal mb-2 flex items-center gap-2">
        <Mail className="w-6 h-6" /> 请帖投放
      </h2>
      <p className="text-sm text-ink-light mb-4">手写请帖送往各处，吸引特定客群。文案文风需与夜场故事相合，否则会反噬口碑。</p>

      <div className="mb-5">
        <div className="divider-ancient font-brush text-lg">【选择地点】</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {INVITATION_LOCATIONS.map((loc) => {
            const isSelected = selectedLocation === loc.id
            const canAfford = gold >= loc.cost
            return (
              <div
                key={loc.id}
                onClick={() => canAfford && setSelectedLocation(loc.id)}
                className={`card-ancient cursor-pointer transition-all ${
                  isSelected ? 'border-2 border-gold bg-gold/10' : ''
                } ${!canAfford ? 'opacity-50 cursor-not-allowed' : 'hover:border-gold/50'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{loc.emoji}</span>
                      <div>
                        <div className="font-song font-semibold text-ink">{loc.name}</div>
                        <div className="text-xs text-ink-light">{loc.description}</div>
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-ink-light">
                      <div className="flex justify-between">
                        <span>费用</span>
                        <span className={`font-semibold ${canAfford ? 'text-tea' : 'text-cinnabar'}`}>{loc.cost} 文</span>
                      </div>
                      <div className="flex justify-between mt-1">
                        <span>客群</span>
                        <span>{getTopTypes(loc.customerTypeWeights).join('、')}</span>
                      </div>
                      <div className="flex justify-between mt-1">
                        <span>消费力</span>
                        <span>{loc.wealthModifier >= 1.3 ? '高' : loc.wealthModifier >= 1 ? '中' : '低'}</span>
                      </div>
                    </div>
                  </div>
                  {isSelected && <Check className="w-5 h-5 text-gold flex-shrink-0" />}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {locationData && (
        <div className="mb-5">
          <div className="divider-ancient font-brush text-lg">【选择文风】</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {INVITATION_TONES.map((tone) => {
              const isSelected = selectedTone === tone.id
              return (
                <div
                  key={tone.id}
                  onClick={() => setSelectedTone(tone.id)}
                  className={`card-ancient cursor-pointer transition-all text-center ${
                    isSelected ? 'border-2 border-gold bg-gold/10' : 'hover:border-gold/50'
                  }`}
                >
                  <div className="text-3xl mb-1">{tone.emoji}</div>
                  <div className="font-brush text-xl text-sandal">「{tone.name}」</div>
                  <div className="text-xs text-ink-light mt-1">{tone.description}</div>
                  {isSelected && <Check className="w-4 h-4 text-gold mx-auto mt-2" />}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {toneData && locationData && (
        <div className="mb-5">
          <div className="divider-ancient font-brush text-lg">【预览效果】</div>
          <div className="card-ancient bg-paper-dark/30">
            <div className="text-sm text-ink-light space-y-2">
              <p>
                <span className="text-sandal">送往：</span>
                {locationData.emoji} {locationData.name}
              </p>
              <p>
                <span className="text-sandal">文风：</span>
                {toneData.emoji} 「{toneData.name}」 — {toneData.description}
              </p>
              <p>
                <span className="text-sandal">预计客群：</span>
                {getTopTypes(locationData.customerTypeWeights).join('、')}
              </p>
              <p>
                <span className="text-sandal">消费力修正：</span>
                {locationData.wealthModifier >= 1 ? '+' : ''}
                {Math.round((locationData.wealthModifier - 1) * 100)}%
              </p>
              <p>
                <span className="text-sandal">大方程度：</span>
                {locationData.generosityModifier >= 1 ? '+' : ''}
                {Math.round((locationData.generosityModifier - 1) * 100)}%
              </p>
              <p className="text-xs mt-3 pt-3 border-t border-sandal/20">
                💡 提示：请帖文风「{toneData.name}」偏好 {toneData.matchingTags.slice(0, 3).join('、')} 类故事，
                与 {toneData.conflictingTags.slice(0, 2).join('、')} 类故事相冲。
                选择相合的夜场故事可获得额外收益，不合则会损失口碑。
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={handleSend}
          disabled={!canSend}
          className="btn-gold text-lg px-6 py-2 flex items-center gap-2"
        >
          <Send className="w-5 h-5" />
          送出请帖
          {locationData && <span className="text-sm">（{locationData.cost} 文）</span>}
        </button>
      </div>
    </div>
  )
}
