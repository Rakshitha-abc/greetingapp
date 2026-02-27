import { Confetti } from './Confetti'
import { GlowingBurst } from './GlowingBurst'
import { PartyPopper } from './PartyPopper'

export type AnimationType = 'confetti' | 'partyPopper' | 'glowingBurst'

export function AnimationLayer({
  type,
  runId,
}: {
  type: AnimationType | null
  runId: number
}) {
  if (!type) return null

  return (
    <div className="animationLayer" aria-hidden="true">
      {type === 'confetti' ? (
        <Confetti key={`confetti-${runId}`} />
      ) : type === 'partyPopper' ? (
        <PartyPopper key={`partyPopper-${runId}`} />
      ) : (
        <GlowingBurst key={`glowingBurst-${runId}`} />
      )}
    </div>
  )
}

