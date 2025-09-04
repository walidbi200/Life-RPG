'use client'

import { useGameStore } from '@/lib/store'
import { ShoppingCart } from 'lucide-react'

export function ShopSection() {
  const { rewards, user } = useGameStore()

  return (
    <div className="space-y-8">
      <div className="rpg-card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <ShoppingCart className="text-rpg-gold" size={32} />
          <div>
            <h1 className="text-3xl font-rpg font-bold text-rpg-gold mb-2">
              Marketplace
            </h1>
            <p className="text-rpg-silver">
              Spend your hard-earned gold on rewards
            </p>
          </div>
        </div>
        
        <div className="text-center py-12">
          <ShoppingCart className="text-rpg-gold mx-auto mb-4" size={64} />
          <h3 className="text-xl font-rpg font-semibold text-white mb-2">
            Reward Shop Coming Soon
          </h3>
          <p className="text-rpg-silver">
            This section will allow you to purchase rewards with your earned gold.
          </p>
          <div className="mt-4 text-sm text-rpg-silver">
            Available Gold: {user?.gold.toLocaleString()} MAD
          </div>
          <div className="mt-2 text-sm text-rpg-silver">
            Available Rewards: {rewards.filter(r => !r.purchased).length}
          </div>
        </div>
      </div>
    </div>
  )
}
