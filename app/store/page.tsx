'use client'

import { useEffect, useState } from 'react'
import { useSupabase } from '@/components/providers/SupabaseProvider'
import { supabase } from '@/lib/supabase'
import { Database } from '@/lib/database.types'
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Download, 
  MessageSquare,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  ExternalLink
} from 'lucide-react'
import ModCard from '@/components/ModCard'

type Mod = Database['public']['Tables']['mods']['Row'] & {
  users: { username: string; avatar_url: string | null }
}

type ViewMode = 'grid' | 'list'

export default function StorePage() {
  const { session, user } = useSupabase()
  const [mods, setMods] = useState<Mod[]>([])
  const [filteredMods, setFilteredMods] = useState<Mod[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  const filters = [
    { id: 'all', label: 'All Mods' },
    { id: 'active', label: 'Active' },
    { id: 'free', label: 'Free' },
    { id: 'paid', label: 'Paid' },
    { id: 'aimbot', label: 'Aimbot' },
    { id: 'wallhack', label: 'Wallhack' },
    { id: 'esp', label: 'ESP' },
  ]

  useEffect(() => {
    fetchMods()
  }, [])

  useEffect(() => {
    let filtered = mods

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(mod =>
        mod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mod.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mod.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply category filter
    switch (selectedFilter) {
      case 'active':
        filtered = filtered.filter(mod => mod.status === 'active')
        break
      case 'free':
        filtered = filtered.filter(mod => mod.price === 'free')
        break
      case 'paid':
        filtered = filtered.filter(mod => mod.price === 'paid')
        break
      case 'aimbot':
      case 'wallhack':
      case 'esp':
        filtered = filtered.filter(mod => mod.features.includes(selectedFilter))
        break
    }

    setFilteredMods(filtered)
  }, [mods, searchQuery, selectedFilter])

  const fetchMods = async () => {
    try {
      const { data, error } = await supabase
        .from('mods')
        .select(`
          *,
          users!inner(username, avatar_url)
        `)
        .eq('status', 'active')
        .order('created_at', { ascending: false })

      if (error) throw error
      setMods(data || [])
      setFilteredMods(data || [])
    } catch (error) {
      console.error('Error fetching mods:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (modId: string) => {
    if (!session) {
      // Check guest download limit
      const today = new Date().toISOString().split('T')[0]
      const { data: downloads } = await supabase
        .from('downloads')
        .select('*', { count: 'exact', head: true })
        .eq('ip_address', 'guest') // In real app, get actual IP
        .gte('created_at', today)

      if ((downloads?.count || 0) >= 2) {
        alert('Guest users are limited to 2 downloads per day. Please sign up for unlimited downloads.')
        return
      }
    }

    // Record download
    await supabase.from('downloads').insert({
      mod_id: modId,
      user_id: session?.user.id || null,
      ip_address: session ? 'user' : 'guest',
    })

    // Update mod download count
    await supabase
      .from('mods')
      .update({ downloads: (mods.find(m => m.id === modId)?.downloads || 0) + 1 })
      .eq('id', modId)

    // Update user download count if logged in
    if (session && user) {
      await supabase
        .from('users')
        .update({ 
          download_count: (user.download_count || 0) + 1,
          last_download_date: new Date().toISOString()
        })
        .eq('id', user.id)
    }

    // Fetch updated mods
    fetchMods()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Mod Store</h1>
        <p className="text-gray-400">Browse and download the best BloodStrike mods</p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search mods by name, author, or features..."
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Filter size={20} />
              Filters
            </button>
            <div className="flex bg-gray-800 border border-gray-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-2 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between">
        <p className="text-gray-400">
          Showing {filteredMods.length} of {mods.length} mods
        </p>
        {!session && (
          <p className="text-yellow-400 text-sm">
            ⚠️ Guest users: 2 downloads/day limit
          </p>
        )}
      </div>

      {/* Mods Grid/List */}
      {filteredMods.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No mods found</h3>
          <p className="text-gray-400">Try adjusting your search or filters</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMods.map(mod => (
            <ModCard
              key={mod.id}
              mod={mod}
              onDownload={handleDownload}
              session={session}
              viewMode={viewMode}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMods.map(mod => (
            <ModCard
              key={mod.id}
              mod={mod}
              onDownload={handleDownload}
              session={session}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}
    </div>
  )
}