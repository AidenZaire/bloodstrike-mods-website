'use client'

import { useState } from 'react'
import { useSupabase } from '@/components/providers/SupabaseProvider'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { 
  Upload, 
  Link as LinkIcon,
  DollarSign,
  Key,
  Clock,
  Phone,
  Cpu,
  FileText,
  Shield,
  CheckCircle
} from 'lucide-react'

type ModArchitecture = '32-bit' | '64-bit' | 'both'
type ModPrice = 'free' | 'paid'

export default function UploadPage() {
  const { session, user } = useSupabase()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    author: user?.username || '',
    download_link: '',
    key_link: '',
    price: 'free' as ModPrice,
    key_durability: 'permanent',
    mod_durability: 'permanent',
    author_contact: { telegram: '', whatsapp: '', discord: '' },
    architecture: 'both' as ModArchitecture,
    description: '',
    features: [] as string[],
  })
  const [featureInput, setFeatureInput] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!session) {
      alert('You must be logged in to upload mods')
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase.from('mods').insert({
        ...formData,
        user_id: session.user.id,
        status: 'pending',
        key_status: formData.key_durability === 'permanent' ? 'permanent' : 'active',
        downloads: 0,
      })

      if (error) throw error

      alert('Mod submitted for approval! It will appear in the store after admin approval.')
      router.push('/store')
    } catch (error) {
      console.error('Error uploading mod:', error)
      alert('Failed to upload mod. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const addFeature = () => {
    if (featureInput.trim() && !formData.features.includes(featureInput.trim())) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, featureInput.trim()]
      }))
      setFeatureInput('')
    }
  }

  const removeFeature = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature)
    }))
  }

  const handleContactChange = (platform: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      author_contact: {
        ...prev.author_contact,
        [platform]: value
      }
    }))
  }

  if (!session) {
    return (
      <div className="text-center py-12">
        <Shield className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Authentication Required</h2>
        <p className="text-gray-400 mb-6">You must be logged in to upload mods</p>
        <button
          onClick={() => router.push('/login')}
          className="bg-gradient-to-r from-red-600 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Login to Continue
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Upload Mod</h1>
        <p className="text-gray-400">Share your BloodStrike mod with the community</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Mod Name *</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., BloodStrike Aimbot Pro"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Author Name *</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                value={formData.author}
                onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                placeholder="Your display name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Download Link *</label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="url"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                  value={formData.download_link}
                  onChange={(e) => setFormData(prev => ({ ...prev, download_link: e.target.value }))}
                  placeholder="https://example.com/mod.zip"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Key Link (Optional)</label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="url"
                  className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                  value={formData.key_link}
                  onChange={(e) => setFormData(prev => ({ ...prev, key_link: e.target.value }))}
                  placeholder="https://example.com/key.txt"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Pricing & Durability */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Pricing & Durability
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Price</label>
              <select
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value as ModPrice }))}
              >
                <option value="free">Free</option>
                <option value="paid">Paid</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Key Durability</label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <select
                  className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                  value={formData.key_durability}
                  onChange={(e) => setFormData(prev => ({ ...prev, key_durability: e.target.value }))}
                >
                  <option value="permanent">Permanent</option>
                  <option value="1 day">1 Day</option>
                  <option value="3 days">3 Days</option>
                  <option value="7 days">7 Days</option>
                  <option value="30 days">30 Days</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Mod Durability</label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <select
                  className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                  value={formData.mod_durability}
                  onChange={(e) => setFormData(prev => ({ ...prev, mod_durability: e.target.value }))}
                >
                  <option value="permanent">Permanent</option>
                  <option value="1 week">1 Week</option>
                  <option value="1 month">1 Month</option>
                  <option value="3 months">3 Months</option>
                  <option value="until update">Until Next Update</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5" />
            Contact Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Telegram</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                value={formData.author_contact.telegram}
                onChange={(e) => handleContactChange('telegram', e.target.value)}
                placeholder="@username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">WhatsApp</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                value={formData.author_contact.whatsapp}
                onChange={(e) => handleContactChange('whatsapp', e.target.value)}
                placeholder="+1234567890"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Discord</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                value={formData.author_contact.discord}
                onChange={(e) => handleContactChange('discord', e.target.value)}
                placeholder="username#0000"
              />
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5" />
            Technical Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Architecture</label>
              <select
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                value={formData.architecture}
                onChange={(e) => setFormData(prev => ({ ...prev, architecture: e.target.value as ModArchitecture }))}
              >
                <option value="32-bit">32-bit</option>
                <option value="64-bit">64-bit</option>
                <option value="both">Both</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Features</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors"
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                  placeholder="e.g., Aimbot, Wallhack, ESP"
                />
                <button
                  type="button"
                  onClick={addFeature}
                  className="px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.features.map((feature, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-gray-700 rounded-full text-sm"
                  >
                    {feature}
                    <button
                      type="button"
                      onClick={() => removeFeature(feature)}
                      className="text-gray-400 hover:text-white"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Description & Features
          </h2>
          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              required
              rows={6}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors resize-none"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe your mod in detail. Include features, requirements, installation instructions, etc."
            />
          </div>
        </div>

        {/* Submit */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span>Your mod will be reviewed by admins before appearing in the store</span>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-red-600 to-pink-600 px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white inline-block mr-2"></div>
                  Uploading...
                </>
              ) : (
                'Submit for Approval'
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}