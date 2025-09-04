'use client'

import { useGameStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import { 
  Home, 
  User, 
  Target, 
  BookOpen, 
  Sword, 
  Trophy, 
  ShoppingCart,
  LogOut,
  Menu,
  X
} from 'lucide-react'
import { useState } from 'react'

export function Navigation() {
  const { currentView, setCurrentView, user } = useGameStore()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  const navItems = [
    { id: 'dashboard', label: 'Kingdom Map', icon: Home },
    { id: 'character', label: 'Character Sheet', icon: User },
    { id: 'habits', label: 'Training Grounds', icon: Target },
    { id: 'quests', label: 'Adventure Log', icon: BookOpen },
    { id: 'bosses', label: "Dragon's Lair", icon: Sword },
    { id: 'achievements', label: 'Hall of Heroes', icon: Trophy },
    { id: 'shop', label: 'Marketplace', icon: ShoppingCart },
  ]

  return (
    <nav className="bg-rpg-darker/90 backdrop-blur-sm border-b border-rpg-accent/50 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="text-2xl font-rpg font-bold text-rpg-gold">
              Life RPG
            </div>
            <div className="hidden sm:block text-sm text-rpg-silver">
              Epic Edition
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.id
              
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id as any)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-rpg-accent text-rpg-gold border border-rpg-gold/50'
                      : 'text-rpg-silver hover:text-white hover:bg-rpg-accent/50'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-rpg text-sm">{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* User Info & Logout */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm">
              <span className="text-rpg-silver">Welcome,</span>
              <span className="text-rpg-gold font-semibold">{user?.name}</span>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-3 py-2 text-rpg-silver hover:text-white hover:bg-rpg-accent/50 rounded-lg transition-all duration-200"
            >
              <LogOut size={18} />
              <span className="hidden sm:block font-rpg text-sm">Logout</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-rpg-silver hover:text-white hover:bg-rpg-accent/50 rounded-lg"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-rpg-accent/50">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = currentView === item.id
                
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id as any)
                      setIsMobileMenuOpen(false)
                    }}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-rpg-accent text-rpg-gold border border-rpg-gold/50'
                        : 'text-rpg-silver hover:text-white hover:bg-rpg-accent/50'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-rpg">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
