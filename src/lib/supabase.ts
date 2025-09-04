import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check .env.local')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface User {
  id: string
  email: string
  name: string
  level: number
  exp: number
  gold: number
  health: number
  energy: number
  stats: {
    discipline: number
    knowledge: number
    it_skills: number
    fitness: number
    wealth: number
  }
  avatar_url?: string
  motto?: string
  created_at: string
  updated_at: string
}

export interface Habit {
  id: string
  user_id: string
  name: string
  type: 'good' | 'bad'
  exp_impact: number
  frequency: 'daily' | 'weekly'
  streak: number
  last_completed_date?: string
  completed_today: boolean
  created_at: string
  updated_at: string
}

export interface Quest {
  id: string
  user_id: string
  name: string
  type: 'daily' | 'weekly' | 'monthly'
  exp_reward: number
  gold_reward: number
  completed: boolean
  due_date: string
  streak: number
  created_at: string
  updated_at: string
}

export interface Boss {
  id: string
  user_id: string
  name: string
  goal_description: string
  exp_reward: number
  gold_reward: number
  completed: boolean
  progress: number
  created_at: string
  updated_at: string
}

export interface Achievement {
  id: string
  user_id: string
  name: string
  description: string
  unlocked: boolean
  exp_bonus: number
  created_at: string
  updated_at: string
}

export interface Reward {
  id: string
  user_id: string
  name: string
  cost: number
  description: string
  purchased: boolean
  quantity: number
  created_at: string
  updated_at: string
}

export interface CompletionLog {
  id: string
  user_id: string
  date: string
  related_id: string
  related_type: 'habit' | 'quest'
  completed: boolean
  created_at: string
}
