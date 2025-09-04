'use client'

import { useGameStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import { 
  Target, 
  CheckCircle, 
  XCircle, 
  Plus, 
  Calendar,
  TrendingUp,
  Filter
} from 'lucide-react'
import { useState } from 'react'

export function HabitsSection() {
  const { habits, user, setHabits } = useGameStore()
  const [filter, setFilter] = useState<'all' | 'good' | 'bad'>('all')
  const [showAddForm, setShowAddForm] = useState(false)

  const filteredHabits = habits.filter(habit => {
    if (filter === 'all') return true
    return habit.type === filter
  })

  const handleHabitToggle = async (habitId: string, completed: boolean) => {
    if (!user) return

    try {
      // Update habit completion status
      const { error } = await supabase
        .from('habits')
        .update({ 
          completed_today: completed,
          last_completed_date: completed ? new Date().toISOString() : null
        })
        .eq('id', habitId)

      if (error) throw error

      // Update local state
      setHabits(habits.map(habit => 
        habit.id === habitId 
          ? { ...habit, completed_today: completed }
          : habit
      ))

      // TODO: Update user EXP and Gold based on habit completion
      // This would be handled by database triggers in a full implementation

    } catch (error) {
      console.error('Error updating habit:', error)
    }
  }

  const handleAddHabit = async (formData: FormData) => {
    if (!user) return

    const name = formData.get('name') as string
    const type = formData.get('type') as 'good' | 'bad'
    const expImpact = parseInt(formData.get('expImpact') as string)
    const frequency = formData.get('frequency') as 'daily' | 'weekly'

    if (!name || !type || !expImpact || !frequency) return

    try {
      const { data, error } = await supabase
        .from('habits')
        .insert([{
          user_id: user.id,
          name,
          type,
          exp_impact: expImpact,
          frequency,
          streak: 0,
          completed_today: false
        }])
        .select()

      if (error) throw error

      if (data) {
        setHabits([...habits, data[0]])
        setShowAddForm(false)
      }

    } catch (error) {
      console.error('Error adding habit:', error)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rpg-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-rpg font-bold text-rpg-gold mb-2">
              Training Grounds
            </h1>
            <p className="text-rpg-silver">
              Master your daily habits and build consistency
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="rpg-button flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>Add Habit</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">
              {habits.length}
            </div>
            <div className="text-sm text-rpg-silver">Total Habits</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">
              {habits.filter(h => h.type === 'good').length}
            </div>
            <div className="text-sm text-rpg-silver">Good Habits</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">
              {habits.filter(h => h.type === 'bad').length}
            </div>
            <div className="text-sm text-rpg-silver">Bad Habits</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-rpg-gold">
              {habits.filter(h => h.completed_today).length}
            </div>
            <div className="text-sm text-rpg-silver">Completed Today</div>
          </div>
        </div>
      </div>

      {/* Add Habit Form */}
      {showAddForm && (
        <div className="rpg-card p-6">
          <h3 className="text-xl font-rpg font-semibold text-rpg-gold mb-4">
            Add New Habit
          </h3>
          <form action={handleAddHabit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-rpg-silver mb-2">Habit Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-3 py-2 bg-rpg-darker border border-rpg-accent/50 rounded-lg text-white focus:border-rpg-accent focus:outline-none"
                  placeholder="e.g., Morning Routine"
                />
              </div>
              <div>
                <label className="block text-sm text-rpg-silver mb-2">Type</label>
                <select
                  name="type"
                  required
                  className="w-full px-3 py-2 bg-rpg-darker border border-rpg-accent/50 rounded-lg text-white focus:border-rpg-accent focus:outline-none"
                >
                  <option value="good">Good Habit</option>
                  <option value="bad">Bad Habit</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-rpg-silver mb-2">EXP Impact</label>
                <input
                  type="number"
                  name="expImpact"
                  required
                  min="-50"
                  max="50"
                  className="w-full px-3 py-2 bg-rpg-darker border border-rpg-accent/50 rounded-lg text-white focus:border-rpg-accent focus:outline-none"
                  placeholder="10"
                />
              </div>
              <div>
                <label className="block text-sm text-rpg-silver mb-2">Frequency</label>
                <select
                  name="frequency"
                  required
                  className="w-full px-3 py-2 bg-rpg-darker border border-rpg-accent/50 rounded-lg text-white focus:border-rpg-accent focus:outline-none"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-3">
              <button type="submit" className="rpg-button">
                Add Habit
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rpg-button-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="rpg-card p-4">
        <div className="flex items-center space-x-4">
          <Filter className="text-rpg-silver" size={20} />
          <span className="text-rpg-silver">Filter:</span>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-lg text-sm transition-all ${
              filter === 'all' 
                ? 'bg-rpg-accent text-white' 
                : 'text-rpg-silver hover:text-white'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('good')}
            className={`px-3 py-1 rounded-lg text-sm transition-all ${
              filter === 'good' 
                ? 'bg-green-600 text-white' 
                : 'text-rpg-silver hover:text-white'
            }`}
          >
            Good Habits
          </button>
          <button
            onClick={() => setFilter('bad')}
            className={`px-3 py-1 rounded-lg text-sm transition-all ${
              filter === 'bad' 
                ? 'bg-red-600 text-white' 
                : 'text-rpg-silver hover:text-white'
            }`}
          >
            Bad Habits
          </button>
        </div>
      </div>

      {/* Habits List */}
      <div className="space-y-4">
        {filteredHabits.map((habit) => (
          <div
            key={habit.id}
            className={`rpg-card p-4 border-l-4 ${
              habit.type === 'good' ? 'border-green-500' : 'border-red-500'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleHabitToggle(habit.id, !habit.completed_today)}
                  className={`p-2 rounded-full transition-all ${
                    habit.completed_today
                      ? 'bg-green-600 text-white'
                      : 'bg-rpg-darker text-rpg-silver hover:bg-rpg-accent/50'
                  }`}
                >
                  {habit.completed_today ? (
                    <CheckCircle size={20} />
                  ) : (
                    <XCircle size={20} />
                  )}
                </button>
                
                <div>
                  <h3 className={`font-rpg font-semibold ${
                    habit.completed_today ? 'text-green-400 line-through' : 'text-white'
                  }`}>
                    {habit.name}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-rpg-silver">
                    <div className="flex items-center space-x-1">
                      <Target size={14} />
                      <span>{habit.frequency}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp size={14} />
                      <span className={habit.exp_impact > 0 ? 'text-green-400' : 'text-red-400'}>
                        {habit.exp_impact > 0 ? '+' : ''}{habit.exp_impact} EXP
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{habit.streak} day streak</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-sm font-semibold ${
                  habit.type === 'good' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {habit.type === 'good' ? 'Good' : 'Bad'} Habit
                </div>
                {habit.last_completed_date && (
                  <div className="text-xs text-rpg-silver">
                    Last: {new Date(habit.last_completed_date).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {filteredHabits.length === 0 && (
          <div className="rpg-card p-8 text-center">
            <Target className="text-rpg-silver mx-auto mb-4" size={48} />
            <h3 className="text-xl font-rpg font-semibold text-white mb-2">
              No habits found
            </h3>
            <p className="text-rpg-silver">
              {filter === 'all' 
                ? "Start by adding your first habit!" 
                : `No ${filter} habits found. Try changing the filter.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
