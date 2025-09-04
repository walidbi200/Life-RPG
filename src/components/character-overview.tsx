'use client'

import { useGameStore } from '@/lib/store'
import { Heart, Zap, Star, Coins } from 'lucide-react'

export function CharacterOverview() {
  const { user, getLevel, getExpProgress, getEnergyPercentage } = useGameStore()

  if (!user) return null

  const level = getLevel()
  const expProgress = getExpProgress()
  const energyPercentage = getEnergyPercentage()

  return (
    <div className="rpg-card p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-rpg font-bold text-rpg-gold mb-2">
          {user.name}
        </h2>
        <p className="text-rpg-silver text-sm">
          {user.motto || "Adventure awaits!"}
        </p>
      </div>

      {/* Level and EXP */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Star className="text-rpg-gold" size={20} />
            <span className="font-rpg font-semibold text-white">
              Level {level}
            </span>
          </div>
          <span className="text-sm text-rpg-silver">
            {Math.round(expProgress)}% to next level
          </span>
        </div>
        
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${expProgress}%` }}
          />
        </div>
        
        <div className="flex justify-between text-xs text-rpg-silver mt-1">
          <span>EXP: {user.exp}</span>
          <span>Next: {level * 100}</span>
        </div>
      </div>

      {/* Health and Energy */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Health */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-2">
            <Heart className="health-heart" />
            <span className="font-rpg font-semibold text-white">
              Health
            </span>
          </div>
          <div className="flex justify-center space-x-1">
            {Array.from({ length: 3 }, (_, i) => (
              <Heart
                key={i}
                className={`text-2xl ${
                  i < user.health ? 'text-rpg-health' : 'text-gray-600'
                }`}
                fill={i < user.health ? 'currentColor' : 'none'}
              />
            ))}
          </div>
        </div>

        {/* Energy */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-2">
            <Zap className="text-rpg-energy" size={20} />
            <span className="font-rpg font-semibold text-white">
              Energy
            </span>
          </div>
          <div className="progress-bar h-2">
            <div 
              className="energy-bar h-full rounded-full transition-all duration-500"
              style={{ width: `${energyPercentage}%` }}
            />
          </div>
          <div className="text-xs text-rpg-silver mt-1">
            {Math.round(energyPercentage)}%
          </div>
        </div>
      </div>

      {/* Gold */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Coins className="text-rpg-gold" size={20} />
          <span className="font-rpg font-semibold text-white">
            Gold
          </span>
        </div>
        <div className="text-2xl font-bold gold-text">
          {user.gold.toLocaleString()} MAD
        </div>
      </div>
    </div>
  )
}
