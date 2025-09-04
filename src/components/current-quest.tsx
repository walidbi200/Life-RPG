'use client'

import { useGameStore } from '@/lib/store'
import { BookOpen, Target, Star, Calendar } from 'lucide-react'

export function CurrentQuest() {
  const { quests, bosses } = useGameStore()

  // Find the most important active quest (prioritize monthly > weekly > daily)
  const activeQuests = quests.filter(q => !q.completed)
  const priorityQuest = activeQuests.find(q => q.type === 'monthly') || 
                       activeQuests.find(q => q.type === 'weekly') || 
                       activeQuests.find(q => q.type === 'daily')

  // Find the most important active boss
  const activeBosses = bosses.filter(b => !b.completed)
  const priorityBoss = activeBosses[0]

  if (!priorityQuest && !priorityBoss) {
    return (
      <div className="rpg-card p-6 text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Star className="text-rpg-gold" size={24} />
          <h3 className="text-xl font-rpg font-semibold text-rpg-gold">
            All Quests Complete!
          </h3>
        </div>
        <p className="text-rpg-silver">
          Congratulations! You've completed all your current objectives.
        </p>
      </div>
    )
  }

  return (
    <div className="rpg-card p-6">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-rpg font-bold text-rpg-gold mb-2">
          Current Mission
        </h3>
        <p className="text-rpg-silver">
          Focus on your most important objective
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Priority Quest */}
        {priorityQuest && (
          <div className="bg-rpg-accent/20 border border-rpg-accent/50 rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-3">
              <BookOpen className="text-rpg-silver" size={24} />
              <div>
                <h4 className="font-rpg font-semibold text-white">
                  {priorityQuest.name}
                </h4>
                <div className="flex items-center space-x-2 text-sm text-rpg-silver">
                  <Calendar size={16} />
                  <span className="capitalize">{priorityQuest.type} Quest</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-rpg-silver">Rewards:</span>
                <div className="flex items-center space-x-3">
                  <span className="exp-text">+{priorityQuest.exp_reward} EXP</span>
                  <span className="gold-text">+{priorityQuest.gold_reward} Gold</span>
                </div>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-rpg-silver">Due:</span>
                <span className="text-white">
                  {new Date(priorityQuest.due_date).toLocaleDateString()}
                </span>
              </div>
              
              {priorityQuest.streak > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-rpg-silver">Streak:</span>
                  <span className="text-rpg-gold">{priorityQuest.streak} days</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Priority Boss */}
        {priorityBoss && (
          <div className="bg-rpg-health/10 border border-rpg-health/50 rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-3">
              <Target className="text-rpg-health" size={24} />
              <div>
                <h4 className="font-rpg font-semibold text-white">
                  {priorityBoss.name}
                </h4>
                <div className="text-sm text-rpg-silver">
                  Epic Boss Battle
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="text-sm text-rpg-silver mb-2">
                {priorityBoss.goal_description}
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-rpg-silver">Rewards:</span>
                <div className="flex items-center space-x-3">
                  <span className="exp-text">+{priorityBoss.exp_reward} EXP</span>
                  <span className="gold-text">+{priorityBoss.gold_reward} Gold</span>
                </div>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-rpg-silver">Progress:</span>
                <span className="text-white">{priorityBoss.progress}%</span>
              </div>
              
              <div className="progress-bar h-2">
                <div 
                  className="bg-gradient-to-r from-rpg-health to-rpg-health/80 h-full rounded-full transition-all duration-500"
                  style={{ width: `${priorityBoss.progress}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Motivation Message */}
      <div className="mt-6 text-center">
        <p className="text-rpg-silver text-sm italic">
          "Every great adventure begins with a single step. Keep pushing forward, brave adventurer!"
        </p>
      </div>
    </div>
  )
}
