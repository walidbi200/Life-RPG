'use client'

import { useGameStore } from '@/lib/store'
import { Sword } from 'lucide-react'

export function BossesSection() {
  const { bosses } = useGameStore()

  return (
    <div className="space-y-8">
      <div className="rpg-card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Sword className="text-rpg-health" size={32} />
          <div>
            <h1 className="text-3xl font-rpg font-bold text-rpg-gold mb-2">
              Dragon's Lair
            </h1>
            <p className="text-rpg-silver">
              Face mighty challenges and epic boss battles
            </p>
          </div>
        </div>
        
        <div className="text-center py-12">
          <Sword className="text-rpg-health mx-auto mb-4" size={64} />
          <h3 className="text-xl font-rpg font-semibold text-white mb-2">
            Boss Battles Coming Soon
          </h3>
          <p className="text-rpg-silver">
            This section will allow you to track progress on major life goals and challenges.
          </p>
          <div className="mt-4 text-sm text-rpg-silver">
            Active Bosses: {bosses.filter(b => !b.completed).length}
          </div>
        </div>
      </div>
    </div>
  )
}
