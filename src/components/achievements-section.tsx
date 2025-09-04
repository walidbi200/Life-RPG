'use client'

import { useGameStore } from '@/lib/store'
import { Trophy } from 'lucide-react'

export function AchievementsSection() {
  const { achievements } = useGameStore()

  return (
    <div className="space-y-8">
      <div className="rpg-card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Trophy className="text-rpg-bronze" size={32} />
          <div>
            <h1 className="text-3xl font-rpg font-bold text-rpg-gold mb-2">
              Hall of Heroes
            </h1>
            <p className="text-rpg-silver">
              Celebrate your victories and unlock achievements
            </p>
          </div>
        </div>
        
        <div className="text-center py-12">
          <Trophy className="text-rpg-bronze mx-auto mb-4" size={64} />
          <h3 className="text-xl font-rpg font-semibold text-white mb-2">
            Achievements Coming Soon
          </h3>
          <p className="text-rpg-silver">
            This section will showcase your accomplishments and milestones.
          </p>
          <div className="mt-4 text-sm text-rpg-silver">
            Unlocked: {achievements.filter(a => a.unlocked).length}/{achievements.length}
          </div>
        </div>
      </div>
    </div>
  )
}
