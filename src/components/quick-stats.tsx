'use client'

import { useGameStore } from '@/lib/store'
import { Target, Calendar, TrendingUp, Award } from 'lucide-react'

export function QuickStats() {
  const { 
    habits, 
    quests, 
    getCompletedTasksToday, 
    getTotalTasksToday 
  } = useGameStore()

  const completedToday = getCompletedTasksToday()
  const totalToday = getTotalTasksToday()
  const completionRate = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0

  // Calculate current streaks
  const maxHabitStreak = habits.length > 0 ? Math.max(...habits.map(h => h.streak)) : 0
  const maxQuestStreak = quests.length > 0 ? Math.max(...quests.map(q => q.streak)) : 0
  const currentStreak = Math.max(maxHabitStreak, maxQuestStreak)

  return (
    <div className="rpg-card p-4">
      <h3 className="text-lg font-rpg font-semibold text-rpg-gold mb-4 text-center">
        Today's Progress
      </h3>
      
      <div className="space-y-4">
        {/* Daily Completion */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Target className="text-rpg-exp" size={18} />
            <span className="text-sm text-white">Daily Tasks</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-white">
              {completedToday}/{totalToday}
            </div>
            <div className="text-xs text-rpg-silver">
              {completionRate}% complete
            </div>
          </div>
        </div>

        {/* Current Streak */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="text-rpg-gold" size={18} />
            <span className="text-sm text-white">Current Streak</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-rpg-gold">
              {currentStreak} days
            </div>
            <div className="text-xs text-rpg-silver">
              {currentStreak > 0 ? 'Keep it up!' : 'Start your streak!'}
            </div>
          </div>
        </div>

        {/* Active Habits */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Award className="text-rpg-silver" size={18} />
            <span className="text-sm text-white">Active Habits</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-white">
              {habits.filter(h => h.frequency === 'daily').length}
            </div>
            <div className="text-xs text-rpg-silver">
              daily habits
            </div>
          </div>
        </div>

        {/* Active Quests */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="text-rpg-bronze" size={18} />
            <span className="text-sm text-white">Active Quests</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-white">
              {quests.filter(q => !q.completed).length}
            </div>
            <div className="text-xs text-rpg-silver">
              pending quests
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
