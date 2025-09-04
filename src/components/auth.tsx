'use client'

import { useRouter } from 'next/navigation'

export function AuthPanel() {
  const router = useRouter()
  return (
    <div className="min-h-screen flex items-center justify-center bg-rpg-dark">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-4xl font-rpg font-bold text-rpg-gold mb-2">Life RPG System</h1>
          <p className="text-xl text-rpg-silver mb-8">Single-User Mode</p>
          <div className="text-sm text-gray-400 mb-8">
            This app is configured for a single user. No login is required.
          </div>
        </div>

        <div className="rpg-card p-6 text-center">
          <button
            type="button"
            className="px-6 py-3 bg-rpg-gold text-black font-semibold rounded hover:opacity-90"
            onClick={() => router.push('/')}
          >
            Enter Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
