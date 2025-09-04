import { create } from 'zustand'
import { User, Habit, Quest, Boss, Achievement, Reward } from './supabase'

interface GameState {
  user: User | null
  habits: Habit[]
  quests: Quest[]
  bosses: Boss[]
  achievements: Achievement[]
  rewards: Reward[]
  isLoading: boolean
  currentView: 'dashboard' | 'character' | 'habits' | 'quests' | 'bosses' | 'achievements' | 'shop'
  
  // Actions
  setUser: (user: User | null) => void
  setHabits: (habits: Habit[]) => void
  setQuests: (quests: Quest[]) => void
  setBosses: (bosses: Boss[]) => void
  setAchievements: (achievements: Achievement[]) => void
  setRewards: (rewards: Reward[]) => void
  setLoading: (loading: boolean) => void
  setCurrentView: (view: GameState['currentView']) => void
  
  // Game calculations
  getTotalExp: () => number
  getLevel: () => number
  getExpToNextLevel: () => number
  getExpProgress: () => number
  getCompletedTasksToday: () => number
  getTotalTasksToday: () => number
  getEnergyPercentage: () => number
}

export const useGameStore = create<GameState>((set, get) => ({
  user: null,
  habits: [],
  quests: [],
  bosses: [],
  achievements: [],
  rewards: [],
  isLoading: false,
  currentView: 'dashboard',
  
  setUser: (user) => set({ user }),
  setHabits: (habits) => set({ habits }),
  setQuests: (quests) => set({ quests }),
  setBosses: (bosses) => set({ bosses }),
  setAchievements: (achievements) => set({ achievements }),
  setRewards: (rewards) => set({ rewards }),
  setLoading: (loading) => set({ isLoading: loading }),
  setCurrentView: (view) => set({ currentView: view }),
  
  getTotalExp: () => {
    const { user, habits, quests, achievements, bosses } = get()
    if (!user) return 0
    
    const habitExp = habits.reduce((sum, habit) => sum + (habit.completed_today ? habit.exp_impact : 0), 0)
    const questExp = quests.reduce((sum, quest) => sum + (quest.completed ? quest.exp_reward : 0), 0)
    const achievementExp = achievements.reduce((sum, achievement) => sum + (achievement.unlocked ? achievement.exp_bonus : 0), 0)
    const bossExp = bosses.reduce((sum, boss) => sum + (boss.completed ? boss.exp_reward : 0), 0)
    
    return user.exp + habitExp + questExp + achievementExp + bossExp
  },
  
  getLevel: () => {
    const totalExp = get().getTotalExp()
    return Math.floor(totalExp / 100) + 1
  },
  
  getExpToNextLevel: () => {
    const totalExp = get().getTotalExp()
    const currentLevel = get().getLevel()
    const expForCurrentLevel = (currentLevel - 1) * 100
    return 100 - (totalExp - expForCurrentLevel)
  },
  
  getExpProgress: () => {
    const totalExp = get().getTotalExp()
    const currentLevel = get().getLevel()
    const expForCurrentLevel = (currentLevel - 1) * 100
    return ((totalExp - expForCurrentLevel) / 100) * 100
  },
  
  getCompletedTasksToday: () => {
    const { habits, quests } = get()
    const completedHabits = habits.filter(habit => habit.completed_today).length
    const completedQuests = quests.filter(quest => quest.completed && quest.type === 'daily').length
    return completedHabits + completedQuests
  },
  
  getTotalTasksToday: () => {
    const { habits, quests } = get()
    const dailyHabits = habits.filter(habit => habit.frequency === 'daily').length
    const dailyQuests = quests.filter(quest => quest.type === 'daily').length
    return dailyHabits + dailyQuests
  },
  
  getEnergyPercentage: () => {
    const completed = get().getCompletedTasksToday()
    const total = get().getTotalTasksToday()
    return total > 0 ? (completed / total) * 100 : 100
  }
}))
