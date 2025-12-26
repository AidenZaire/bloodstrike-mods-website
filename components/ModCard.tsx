'use client'

import { Database } from '@/lib/database.types'
import { 
  Download, 
  MessageSquare,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  ExternalLink,
  User,
  DollarSign,
  Cpu
} from 'lucide-react'
import { useState } from 'react'

type Mod = Database['public']['Tables']['mods']['Row'] & {
  users: { username: string; avatar_url: string | null }
}

interface ModCardProps {
  mod: Mod
  onDownload: (modId: string) => Promise<void>
  session: any
  viewMode: 'grid' | 'list'
}

export default function ModCard({ mod, onDownload, session, viewMode }: ModCardProps) {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      await onDownload(mod.id)
    } finally {
      setIsDownloading(false)
    }
  }

  const getStatusColor = () => {
    switch (mod.key_status) {
      case 'active': return 'text-green-500'
      case 'expired': return 'text-red-500'
      case 'permanent': return 'text-blue-500'
      default: return 'text-gray-500'
    }
  }

  const getStatusIcon = () => {
    switch (mod.key_status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'expired': return <XCircle className="w-4 h-4" />
      case 'permanent': return <Star className="w-4 h-4" />
      default: return null
    }
  }

  if (viewMode === 'list') {
    return (
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-red-500/50 transition-colors">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-xl font-bold">{mod.name}</h3>
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()} bg-gray-800`}>
                {getStatusIcon()}
                {mod.key_status}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                mod.price === 'free' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                <DollarSign className="inline w-3 h-3 mr-1" />
                {mod.price === 'free' ? 'Free' : 'Paid'}
              </span>
            </div>
            
            <p className="text-gray-400 mb-4">{mod.description}</p>
            
            <div className="flex flex-wrap gap-3 mb-4">
              <div className="flex items-center gap-1 text-sm text-gray-300">
                <User className="w-4 h-4" />
                <span>{mod.author}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-300">
                <Cpu className="w-4 h-4" />
                <span>{mod.architecture}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-300">
                <Clock className="w-4 h-4" />
                <span>Mod: {mod.mod_durability}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-300">
                <Download className="w-4 h-4" />
                <span>{mod.downloads} downloads</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {mod.features.map((feature, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-700 rounded-full text-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isDownloading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Download
                </>
              )}
            </button>
            
            {mod.key_link && mod.key_status !== 'permanent' && (
              <a
                href={mod.key_link}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold border transition-colors ${
                  mod.key_status === 'expired'
                    ? 'border-red-500 text-red-400 hover:bg-red-500/10'
                    : 'border-green-500 text-green-400 hover:bg-green-500/10'
                }`}
              >
                <ExternalLink className="w-4 h-4" />
                {mod.key_status === 'expired' ? 'Key Expired' : 'Get Key'}
              </a>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-red-500/50 transition-colors flex flex-col h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold mb-1">{mod.name}</h3>
          <div className="flex items-center gap-2">
            <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor()} bg-gray-800`}>
              {mod.key_status}
            </span>
            <span className={`text-xs px-2 py-1 rounded-full ${
              mod.price === 'free' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
            }`}>
              {mod.price === 'free' ? 'Free' : 'Paid'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-400">
          <Download className="w-4 h-4" />
          {mod.downloads}
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{mod.description}</p>

      {/* Features */}
      <div className="flex flex-wrap gap-2 mb-4">
        {mod.features.slice(0, 3).map((feature, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-gray-700 rounded text-xs"
          >
            {feature}
          </span>
        ))}
        {mod.features.length > 3 && (
          <span className="px-2 py-1 bg-gray-700 rounded text-xs">
            +{mod.features.length - 3}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="space-y-2 mb-6">
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-gray-500" />
          <span className="text-gray-300">By {mod.author}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Cpu className="w-4 h-4 text-gray-500" />
          <span className="text-gray-300">{mod.architecture}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-gray-500" />
          <span className="text-gray-300">Valid for {mod.mod_durability}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-auto space-y-3">
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-pink-600 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {isDownloading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
              Downloading...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Download Now
            </>
          )}
        </button>
        
        {mod.key_link && mod.key_status !== 'permanent' && (
          <a
            href={mod.key_link}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg font-semibold border transition-colors text-sm ${
              mod.key_status === 'expired'
                ? 'border-red-500 text-red-400 hover:bg-red-500/10'
                : 'border-green-500 text-green-400 hover:bg-green-500/10'
            }`}
          >
            <ExternalLink className="w-4 h-4" />
            {mod.key_status === 'expired' ? 'Key Expired' : 'Get Key'}
          </a>
        )}
      </div>
    </div>
  )
}