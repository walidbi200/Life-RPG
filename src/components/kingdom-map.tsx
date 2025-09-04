'use client'

import { useGameStore } from '@/lib/store'
import { 
  Castle, 
  Target, 
  BookOpen, 
  Sword, 
  Trophy, 
  ShoppingCart,
  MapPin,
  Star
} from 'lucide-react'

export function KingdomMap() {
  const { currentView, setCurrentView, habits, quests, bosses, achievements, rewards } = useGameStore()

  const areas = [
    {
      id: 'dashboard',
      name: 'Kingdom Map',
      description: 'Your central command center',
      icon: Castle,
      color: 'text-rpg-gold',
      bgColor: 'bg-rpg-gold/20',
      borderColor: 'border-rpg-gold/50',
      stats: {
        label: 'Overview',
        value: 'All Systems'
      }
    },
    {
      id: 'habits',
      name: 'Training Grounds',
      description: 'Master your daily habits',
      icon: Target,
      color: 'text-rpg-exp',
      bgColor: 'bg-rpg-exp/20',
      borderColor: 'border-rpg-exp/50',
      stats: {
        label: 'Active Habits',
        value: `${habits.filter(h => h.frequency === 'daily').length} daily`
      }
    },
    {
      id: 'quests',
      name: 'Adventure Log',
      description: 'Embark on epic quests',
      icon: BookOpen,
      color: 'text-rpg-silver',
      bgColor: 'bg-rpg-silver/20',
      borderColor: 'border-rpg-silver/50',
      stats: {
        label: 'Active Quests',
        value: `${quests.filter(q => !q.completed).length} pending`
      }
    },
    {
      id: 'bosses',
      name: "Dragon's Lair",
      description: 'Face mighty challenges',
      icon: Sword,
      color: 'text-rpg-health',
      bgColor: 'bg-rpg-health/20',
      borderColor: 'border-rpg-health/50',
      stats: {
        label: 'Boss Battles',
        value: `${bosses.filter(b => !b.completed).length} remaining`
      }
    },
    {
      id: 'achievements',
      name: 'Hall of Heroes',
      description: 'Celebrate your victories',
      icon: Trophy,
      color: 'text-rpg-bronze',
      bgColor: 'bg-rpg-bronze/20',
      borderColor: 'border-rpg-bronze/50',
      stats: {
        label: 'Achievements',
        value: `${achievements.filter(a => a.unlocked).length}/${achievements.length}`
      }
    },
    {
      id: 'shop',
      name: 'Marketplace',
      description: 'Spend your hard-earned gold',
      icon: ShoppingCart,
      color: 'text-rpg-gold',
      bgColor: 'bg-rpg-gold/20',
      borderColor: 'border-rpg-gold/50',
      stats: {
        label: 'Available Rewards',
        value: `${rewards.filter(r => !r.purchased).length} items`
      }
    }
  ]

  return (
    <div className="rpg-card p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-rpg font-bold text-rpg-gold mb-2">
          Kingdom Map
        </h2>
        <p className="text-rpg-silver">
          Navigate your realm and discover new adventures
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {areas.map((area) => {
          const Icon = area.icon
          const isActive = currentView === area.id
          
          return (
            <button
              key={area.id}
              onClick={() => setCurrentView(area.id as any)}
              className={`relative group p-6 rounded-lg border-2 transition-all duration-300 transform hover:scale-105 ${
                isActive
                  ? `${area.bgColor} ${area.borderColor} border-2 shadow-lg`
                  : 'bg-rpg-darker/60 border-rpg-accent/30 hover:bg-rpg-darker/80 hover:border-rpg-accent/60'
              }`}
            >
              {/* Active indicator */}
              {isActive && (
                <div className="absolute -top-2 -right-2">
                  <Star className="text-rpg-gold animate-pulse" size={20} />
                </div>
              )}

              {/* Area Icon */}
              <div className="text-center mb-4">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${area.bgColor} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`${area.color} text-2xl`} />
                </div>
              </div>

              {/* Area Info */}
              <div className="text-center">
                <h3 className={`text-lg font-rpg font-semibold mb-2 ${
                  isActive ? area.color : 'text-white'
                }`}>
                  {area.name}
                </h3>
                <p className="text-sm text-rpg-silver mb-4">
                  {area.description}
                </p>
                
                {/* Stats */}
                <div className="text-xs text-rpg-silver">
                  <div className="font-semibold">{area.stats.label}</div>
                  <div className="text-white">{area.stats.value}</div>
                </div>
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-8 pt-6 border-t border-rpg-accent/30">
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-rpg-silver">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-rpg-gold rounded-full"></div>
            <span>Current Area</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-rpg-exp rounded-full"></div>
            <span>Training</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-rpg-health rounded-full"></div>
            <span>Battles</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-rpg-bronze rounded-full"></div>
            <span>Achievements</span>
          </div>
        </div>
      </div>
    </div>
  )
}
