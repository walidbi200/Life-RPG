'use client'

import { useGameStore } from '@/lib/store'
import { BookOpen } from 'lucide-react'

export function QuestsSection() {
  const { quests } = useGameStore()

  return (
    <div className="space-y-8">
      <div className="rpg-card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <BookOpen className="text-rpg-silver" size={32} />
          <div>
            <h1 className="text-3xl font-rpg font-bold text-rpg-gold mb-2">
              Adventure Log
            </h1>
            <p className="text-rpg-silver">
              Embark on epic quests and earn great rewards
            </p>
          </div>
        </div>
        
        <div className="text-center py-12">
          <BookOpen className="text-rpg-silver mx-auto mb-4" size={64} />
          <h3 className="text-xl font-rpg font-semibold text-white mb-2">
            Quests Section Coming Soon
          </h3>
          <p className="text-rpg-silver">
            This section will allow you to manage daily, weekly, and monthly quests.
          </p>
          <div className="mt-4 text-sm text-rpg-silver">
            Active Quests: {quests.filter(q => !q.completed).length}
          </div>
        </div>
      </div>
    </div>
  )
}
