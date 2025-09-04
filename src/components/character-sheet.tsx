'use client'

import { useGameStore } from '@/lib/store'
import { 
  Star, 
  Heart, 
  Zap, 
  Coins, 
  Shield, 
  BookOpen, 
  Code, 
  Dumbbell, 
  TrendingUp,
  Edit3
} from 'lucide-react'
import { useState } from 'react'

export function CharacterSheet() {
  const { user, getLevel, getExpProgress, getEnergyPercentage } = useGameStore()
  const [isEditing, setIsEditing] = useState(false)

  if (!user) return null

  const level = getLevel()
  const expProgress = getExpProgress()
  const energyPercentage = getEnergyPercentage()

  const stats = [
    {
      name: 'Discipline',
      value: user.stats.discipline,
      icon: Shield,
      color: 'text-blue-400',
      description: 'Your ability to maintain routines and stay focused'
    },
    {
      name: 'Knowledge',
      value: user.stats.knowledge,
      icon: BookOpen,
      color: 'text-purple-400',
      description: 'Your accumulated wisdom and learning'
    },
    {
      name: 'IT Skills',
      value: user.stats.it_skills,
      icon: Code,
      color: 'text-green-400',
      description: 'Your technical and programming abilities'
    },
    {
      name: 'Fitness',
      value: user.stats.fitness,
      icon: Dumbbell,
      color: 'text-red-400',
      description: 'Your physical health and strength'
    },
    {
      name: 'Wealth',
      value: user.stats.wealth,
      icon: TrendingUp,
      color: 'text-yellow-400',
      description: 'Your financial prosperity and income'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rpg-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-rpg font-bold text-rpg-gold mb-2">
              Character Sheet
            </h1>
            <p className="text-rpg-silver">
              Your hero's journey and achievements
            </p>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="rpg-button-secondary flex items-center space-x-2"
          >
            <Edit3 size={16} />
            <span>Edit</span>
          </button>
        </div>

        {/* Character Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Level */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Star className="text-rpg-gold" size={24} />
              <span className="text-xl font-rpg font-bold text-white">Level {level}</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${expProgress}%` }}
              />
            </div>
            <div className="text-sm text-rpg-silver mt-1">
              {Math.round(expProgress)}% to next level
            </div>
          </div>

          {/* Health */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Heart className="health-heart" size={24} />
              <span className="text-xl font-rpg font-bold text-white">Health</span>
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
            <div className="text-sm text-rpg-silver mt-1">
              {user.health}/3 hearts
            </div>
          </div>

          {/* Energy */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Zap className="text-rpg-energy" size={24} />
              <span className="text-xl font-rpg font-bold text-white">Energy</span>
            </div>
            <div className="progress-bar h-3">
              <div 
                className="energy-bar h-full rounded-full"
                style={{ width: `${energyPercentage}%` }}
              />
            </div>
            <div className="text-sm text-rpg-silver mt-1">
              {Math.round(energyPercentage)}%
            </div>
          </div>

          {/* Gold */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Coins className="text-rpg-gold" size={24} />
              <span className="text-xl font-rpg font-bold text-white">Gold</span>
            </div>
            <div className="text-2xl font-bold gold-text">
              {user.gold.toLocaleString()}
            </div>
            <div className="text-sm text-rpg-silver mt-1">
              MAD
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="rpg-card p-6">
        <h2 className="text-2xl font-rpg font-bold text-rpg-gold mb-6 text-center">
          Character Stats
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            
            return (
              <div key={stat.name} className="bg-rpg-darker/60 border border-rpg-accent/30 rounded-lg p-4 hover:border-rpg-accent/60 transition-all duration-200">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon className={stat.color} size={24} />
                  <div>
                    <h3 className="font-rpg font-semibold text-white">
                      {stat.name}
                    </h3>
                    <p className="text-sm text-rpg-silver">
                      {stat.description}
                    </p>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  
                  {/* Stat Progress Bar */}
                  <div className="progress-bar h-2">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        stat.color === 'text-blue-400' ? 'bg-blue-400' :
                        stat.color === 'text-purple-400' ? 'bg-purple-400' :
                        stat.color === 'text-green-400' ? 'bg-green-400' :
                        stat.color === 'text-red-400' ? 'bg-red-400' :
                        'bg-yellow-400'
                      }`}
                      style={{ width: `${(stat.value / 10) * 100}%` }}
                    />
                  </div>
                  
                  <div className="text-xs text-rpg-silver mt-1">
                    Level {stat.value}/10
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Character Details */}
      <div className="rpg-card p-6">
        <h2 className="text-2xl font-rpg font-bold text-rpg-gold mb-6 text-center">
          Character Details
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-rpg font-semibold text-white mb-3">
              Personal Information
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-rpg-silver">Name</label>
                <div className="text-white font-semibold">{user.name}</div>
              </div>
              <div>
                <label className="text-sm text-rpg-silver">Email</label>
                <div className="text-white">{user.email}</div>
              </div>
              <div>
                <label className="text-sm text-rpg-silver">Motto</label>
                <div className="text-white italic">
                  {user.motto || "Adventure awaits!"}
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-rpg font-semibold text-white mb-3">
              Journey Stats
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-rpg-silver">Total Experience</label>
                <div className="text-white font-semibold">{user.exp} EXP</div>
              </div>
              <div>
                <label className="text-sm text-rpg-silver">Member Since</label>
                <div className="text-white">
                  {new Date(user.created_at).toLocaleDateString()}
                </div>
              </div>
              <div>
                <label className="text-sm text-rpg-silver">Last Updated</label>
                <div className="text-white">
                  {new Date(user.updated_at).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
