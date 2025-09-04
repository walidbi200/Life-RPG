'use client'

import { useEffect } from 'react'
import { useGameStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import { Navigation } from './navigation'
import { CharacterOverview } from './character-overview'
import { CurrentQuest } from './current-quest'
import { QuickStats } from './quick-stats'
import { KingdomMap } from './kingdom-map'
import { ContentArea } from './content-area'

export function Dashboard() {
  const { 
    user, 
    currentView,
    setHabits, 
    setQuests, 
    setBosses, 
    setAchievements, 
    setRewards,
    setLoading 
  } = useGameStore()

  useEffect(() => {
    const fetchGameData = async () => {
      if (!user) return
      
      setLoading(true)
      
      try {
        // Fetch all game data in parallel
        const [habitsRes, questsRes, bossesRes, achievementsRes, rewardsRes] = await Promise.all([
          supabase.from('habits').select('*').eq('user_id', user.id),
          supabase.from('quests').select('*').eq('user_id', user.id),
          supabase.from('bosses').select('*').eq('user_id', user.id),
          supabase.from('achievements').select('*').eq('user_id', user.id),
          supabase.from('rewards').select('*').eq('user_id', user.id)
        ])

        if (habitsRes.data) setHabits(habitsRes.data)
        if (questsRes.data) setQuests(questsRes.data)
        if (bossesRes.data) setBosses(bossesRes.data)
        if (achievementsRes.data) setAchievements(achievementsRes.data)
        if (rewardsRes.data) setRewards(rewardsRes.data)

        // If no data exists, create default data
        if (!habitsRes.data?.length) {
          await createDefaultHabits(user.id)
        }
        if (!questsRes.data?.length) {
          await createDefaultQuests(user.id)
        }
        if (!bossesRes.data?.length) {
          await createDefaultBosses(user.id)
        }
        if (!achievementsRes.data?.length) {
          await createDefaultAchievements(user.id)
        }
        if (!rewardsRes.data?.length) {
          await createDefaultRewards(user.id)
        }

      } catch (error) {
        console.error('Error fetching game data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchGameData()
  }, [user, setHabits, setQuests, setBosses, setAchievements, setRewards, setLoading])

  if (!user) return null

  return (
    <div className="min-h-screen bg-rpg-dark">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {currentView === 'dashboard' ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Character Overview */}
              <div className="lg:col-span-1">
                <CharacterOverview />
                <div className="mt-6">
                  <QuickStats />
                </div>
              </div>
              
              {/* Center Column - Kingdom Map */}
              <div className="lg:col-span-2">
                <KingdomMap />
              </div>
            </div>
            
            {/* Current Quest Banner */}
            <div className="mt-8">
              <CurrentQuest />
            </div>
          </>
        ) : (
          <div className="min-h-screen">
            <ContentArea />
          </div>
        )}
      </div>
    </div>
  )
}

async function createDefaultHabits(userId: string) {
  const defaultHabits = [
    {
      user_id: userId,
      name: 'Morning Routine (6 AM)',
      type: 'good' as const,
      exp_impact: 10,
      frequency: 'daily' as const,
      streak: 0,
      completed_today: false
    },
    {
      user_id: userId,
      name: 'German Study (2 hours)',
      type: 'good' as const,
      exp_impact: 20,
      frequency: 'daily' as const,
      streak: 0,
      completed_today: false
    },
    {
      user_id: userId,
      name: 'Workout Session',
      type: 'good' as const,
      exp_impact: 15,
      frequency: 'daily' as const,
      streak: 0,
      completed_today: false
    },
    {
      user_id: userId,
      name: 'Oversleeping',
      type: 'bad' as const,
      exp_impact: -5,
      frequency: 'daily' as const,
      streak: 0,
      completed_today: false
    }
  ]

  await supabase.from('habits').insert(defaultHabits)
}

async function createDefaultQuests(userId: string) {
  const defaultQuests = [
    {
      user_id: userId,
      name: 'Complete German Lesson',
      type: 'daily' as const,
      exp_reward: 25,
      gold_reward: 50,
      completed: false,
      due_date: new Date().toISOString(),
      streak: 0
    },
    {
      user_id: userId,
      name: 'Land a New Client',
      type: 'weekly' as const,
      exp_reward: 200,
      gold_reward: 500,
      completed: false,
      due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      streak: 0
    },
    {
      user_id: userId,
      name: 'Earn 1000 MAD this Month',
      type: 'monthly' as const,
      exp_reward: 500,
      gold_reward: 1000,
      completed: false,
      due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      streak: 0
    }
  ]

  await supabase.from('quests').insert(defaultQuests)
}

async function createDefaultBosses(userId: string) {
  const defaultBosses = [
    {
      user_id: userId,
      name: 'Cashflow Beast',
      goal_description: 'Earn 1000 MAD this month',
      exp_reward: 1000,
      gold_reward: 2000,
      completed: false,
      progress: 0
    },
    {
      user_id: userId,
      name: 'Procrastination Demon',
      goal_description: 'Complete 7 days without skipping tasks',
      exp_reward: 800,
      gold_reward: 1500,
      completed: false,
      progress: 0
    },
    {
      user_id: userId,
      name: 'Ausbildung Offer',
      goal_description: 'Get accepted into German Ausbildung program',
      exp_reward: 5000,
      gold_reward: 10000,
      completed: false,
      progress: 0
    }
  ]

  await supabase.from('bosses').insert(defaultBosses)
}

async function createDefaultAchievements(userId: string) {
  const defaultAchievements = [
    {
      user_id: userId,
      name: 'First Steps',
      description: 'Complete your first habit',
      unlocked: false,
      exp_bonus: 50
    },
    {
      user_id: userId,
      name: 'Streak Master',
      description: 'Maintain a 7-day streak',
      unlocked: false,
      exp_bonus: 200
    },
    {
      user_id: userId,
      name: 'Gold Collector',
      description: 'Earn 1000 gold',
      unlocked: false,
      exp_bonus: 300
    }
  ]

  await supabase.from('achievements').insert(defaultAchievements)
}

async function createDefaultRewards(userId: string) {
  const defaultRewards = [
    {
      user_id: userId,
      name: '1 Hour Gaming Session',
      cost: 150,
      description: 'Reward yourself with some gaming time',
      purchased: false,
      quantity: 1
    },
    {
      user_id: userId,
      name: 'Tech Gear Upgrade',
      cost: 2000,
      description: 'Upgrade your equipment',
      purchased: false,
      quantity: 1
    },
    {
      user_id: userId,
      name: 'Weekend Trip',
      cost: 5000,
      description: 'Plan a weekend adventure',
      purchased: false,
      quantity: 1
    }
  ]

  await supabase.from('rewards').insert(defaultRewards)
}
