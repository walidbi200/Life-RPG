'use client'

import { useGameStore } from '@/lib/store'
import { CharacterSheet } from './character-sheet'
import { HabitsSection } from './habits-section'
import { QuestsSection } from './quests-section'
import { BossesSection } from './bosses-section'
import { AchievementsSection } from './achievements-section'
import { ShopSection } from './shop-section'

export function ContentArea() {
  const { currentView } = useGameStore()

  switch (currentView) {
    case 'character':
      return <CharacterSheet />
    case 'habits':
      return <HabitsSection />
    case 'quests':
      return <QuestsSection />
    case 'bosses':
      return <BossesSection />
    case 'achievements':
      return <AchievementsSection />
    case 'shop':
      return <ShopSection />
    default:
      return <CharacterSheet />
  }
}
