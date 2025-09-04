'use client'

import { useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useGameStore } from '@/lib/store'
import { Dashboard } from '@/components/dashboard'

export default function HomePage() {
  const { user, setUser, setLoading } = useGameStore()

  useEffect(() => {
    const ensureSingleUser = async () => {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .limit(1)

        if (error) {
          console.error('Supabase error:', error.message)
        }

        const existing = data?.[0]
        if (existing) {
          setUser(existing as any)
        } else {
          const { data: created, error: insertError } = await supabase
            .from('users')
            .insert([
              {
                name: 'Walid',
                level: 1,
                exp: 0,
                gold: 600,
                health: 3,
                energy: 100,
                stats: {
                  discipline: 1,
                  knowledge: 1,
                  it_skills: 1,
                  fitness: 1,
                  wealth: 1
                }
              }
            ])
            .select()
            .single()
          if (insertError) {
            console.error('Supabase insert error:', insertError.message)
          }
          if (created) setUser(created as any)
        }
      } finally {
        setLoading(false)
      }
    }

    ensureSingleUser()
  }, [setUser, setLoading])

  if (user) {
    return <Dashboard />
  }

  return null
}
