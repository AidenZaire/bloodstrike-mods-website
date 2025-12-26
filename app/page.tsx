'use client'

import { useEffect, useState } from 'react'
import { useSupabase } from '@/components/providers/SupabaseProvider'
import { supabase } from '@/lib/supabase'
import { Download, Users, Package, TrendingUp, Star, Shield, Zap, Globe } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const { session } = useSupabase()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMods: 0,
    totalDownloads: 0,
    activeMods: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Get total users
        const { count: userCount } = await supabase
          .from('users')
          .select('*', { count: 'exact', head: true })

        // Get total mods
        const { count: modCount } = await supabase
          .from('mods')
          .select('*', { count: 'exact', head: true })

        // Get active mods
        const { count: activeModsCount } = await supabase
          .from('mods')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'active')

        // Get total downloads (sum of all mod downloads)
        const { data: mods } = await supabase
          .from('mods')
          .select('downloads')

        const totalDownloads = mods?.reduce((sum, mod) => sum + (mod.downloads || 0), 0) || 0

        setStats({
          totalUsers: userCount || 0,
          totalMods: modCount || 0,
          totalDownloads,
          activeMods: activeModsCount || 0,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statsCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Total Mods',
      value: stats.totalMods,
      icon: Package,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Total Downloads',
      value: stats.totalDownloads.toLocaleString(),
      icon: Download,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Active Mods',
      value: stats.activeMods,
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500',
    },
  ]

  const features = [
    {
      icon: Shield,
      title: 'Safe Downloads',
      description: 'All mods are scanned and verified before approval',
    },
    {
      icon: Zap,
      title: 'Fast Updates',
      description: 'Regular updates to keep mods working with latest game versions',
    },
    {
      icon: Star,
      title: 'Premium Mods',
      description: 'Access to exclusive premium mods from top developers',
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Join thousands of players worldwide',
    },
  ]

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-red-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            BloodStrike Mods
          </span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Download and share the best BloodStrike mods. Aimbot, Wallhack, ESP, Skin hacks, 
          No Recoil, and more. Join our growing community today!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/store"
            className="bg-gradient-to-r from-red-600 to-pink-600 px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Browse Mods
          </Link>
          {!session && (
            <Link
              href="/signup"
              className="bg-gray-800 border border-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              Join Free
            </Link>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Community Stats</h2>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-gray-800/50 rounded-xl p-6 animate-pulse">
                <div className="h-6 bg-gray-700 rounded mb-4"></div>
                <div className="h-10 bg-gray-700 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsCards.map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:scale-105 transition-transform duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className={`w-8 h-8 bg-gradient-to-r ${stat.color} p-2 rounded-lg`} />
                  <span className="text-2xl font-bold">{stat.value}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-300">{stat.title}</h3>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-800/30 border border-gray-700/50 rounded-xl p-6 hover:border-pink-500/50 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-12">
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-300 mb-8">
            {session
              ? 'Browse our mod collection or upload your own mods to share with the community!'
              : 'Sign up for free to unlock unlimited downloads and upload your own mods!'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/store"
              className="bg-gradient-to-r from-red-600 to-pink-600 px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Explore Mod Store
            </Link>
            {!session && (
              <Link
                href="/signup"
                className="border border-gray-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                Create Free Account
              </Link>
            )}
            {session && (
              <Link
                href="/upload"
                className="border border-gray-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                Upload Mod
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}