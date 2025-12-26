'use client'

import { useEffect, useState } from 'react'
import { useSupabase } from '@/components/providers/SupabaseProvider'
import { supabase } from '@/lib/supabase'
import { Database } from '@/lib/database.types'
import {
  Users,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  Download,
  Eye,
  Trash2,
  Search,
  Filter
} from 'lucide-react'

type User = Database['public']['Tables']['users']['Row']
type Mod = Database['public']['Tables']['mods']['Row']

export default function ManagementPage() {
  const { user } = useSupabase()
  const [users, setUsers] = useState<User[]>([])
  const [mods, setMods] = useState<Mod[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('mods')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchData()
    }
  }, [user])

  const fetchData = async () => {
    try {
      const [usersResponse, modsResponse] = await Promise.all([
        supabase.from('users').select('*').order('created_at', { ascending: false }),
        supabase.from('mods').select('*').order('created_at', { ascending: false }),
      ])

      if (usersResponse.data) setUsers(usersResponse.data)
      if (modsResponse.data) setMods(modsResponse.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApproveMod = async (modId: string) => {
    try {
      await supabase
        .from('mods')
        .update({ 
          status: 'active',
          approved_at: new Date().toISOString()
        })
        .eq('id', modId)

      fetchData()
    } catch (error) {
      console.error('Error approving mod:', error)
    }
  }

  const handleRejectMod = async (modId: string) => {
    if (!confirm('Are you sure you want to reject this mod?')) return

    try {
      await supabase
        .from('mods')
        .update({ status: 'inactive' })
        .eq('id', modId)

      fetchData()
    } catch (error) {
      console.error('Error rejecting mod:', error)
    }
  }

  const handleDeleteMod = async (modId: string) => {
    if (!confirm('Are you sure you want to delete this mod? This action cannot be undone.')) return

    try {
      await supabase
        .from('mods')
        .delete()
        .eq('id', modId)

      fetchData()
    } catch (error) {
      console.error('Error deleting mod:', error)
    }
  }

  const handleToggleUserRole = async (userId: string, currentRole: string) => {
    try {
      await supabase
        .from('users')
        .update({ role: currentRole === 'admin' ? 'user' : 'admin' })
        .eq('id', userId)

      fetchData()
    } catch (error) {
      console.error('Error toggling user role:', error)
    }
  }

  const filteredMods = mods.filter(mod =>
    mod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mod.author.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (user?.role !== 'admin') {
    return (
      <div className="text-center py-12">
        <Shield className="w-16 h-16 text-red-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
        <p className="text-gray-400">You must be an administrator to access this page</p>
      </div>
    )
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
        <h1 className="text-4xl font-bold mb-2">Admin Management</h1>
        <p className="text-gray-400">Manage users, mods, and platform settings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Users</p>
              <p className="text-3xl font-bold">{users.length}</p>
            </div>
            <Users className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Mods</p>
              <p className="text-3xl font-bold">{mods.length}</p>
            </div>
            <Package className="w-8 h-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Pending Mods</p>
              <p className="text-3xl font-bold">
                {mods.filter(m => m.status === 'pending').length}
              </p>
            </div>
            <Clock className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Mods</p>
              <p className="text-3xl font-bold">
                {mods.filter(m => m.status === 'active').length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-red-400" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700">
        <div className="flex space-x-8">
          <button
            onClick={() => setActiveTab('mods')}
            className={`pb-4 font-semibold border-b-2 transition-colors ${
              activeTab === 'mods'
                ? 'border-red-500 text-white'
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            <Package className="inline w-5 h-5 mr-2" />
            Mod Management
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`pb-4 font-semibold border-b-2 transition-colors ${
              activeTab === 'users'
                ? 'border-red-500 text-white'
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            <Users className="inline w-5 h-5 mr-2" />
            User Management
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder={`Search ${activeTab}...`}
          className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Content */}
      {activeTab === 'mods' ? (
        <div className="space-y-4">
          {filteredMods.map(mod => (
            <div
              key={mod.id}
              className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-red-500/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold">{mod.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      mod.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : mod.status === 'pending'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {mod.status}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">By {mod.author}</p>
                  <p className="text-gray-400 text-sm line-clamp-1">{mod.description}</p>
                  <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      {mod.downloads} downloads
                    </span>
                    <span>Uploaded: {new Date(mod.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {mod.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApproveMod(mod.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectMod(mod.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleDeleteMod(mod.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4">User</th>
                <th className="text-left py-3 px-4">Email</th>
                <th className="text-left py-3 px-4">Role</th>
                <th className="text-left py-3 px-4">Downloads</th>
                <th className="text-left py-3 px-4">Joined</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {user.avatar_url ? (
                        <img
                          src={user.avatar_url}
                          alt={user.username}
                          className="w-8 h-8 rounded-full"
                        />
                      ) : (
                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                          <Users className="w-4 h-4" />
                        </div>
                      )}
                      <span>{user.username}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      user.role === 'admin'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-gray-700 text-gray-300'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4">{user.download_count || 0}</td>
                  <td className="py-3 px-4">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleToggleUserRole(user.id, user.role)}
                      className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded text-sm transition-colors"
                    >
                      {user.role === 'admin' ? 'Demote' : 'Promote'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}