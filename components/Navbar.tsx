'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSupabase } from '@/components/providers/SupabaseProvider'
import { 
  Home, 
  Store, 
  Upload, 
  User, 
  Settings, 
  LogOut, 
  LogIn, 
  UserPlus,
  Shield
} from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { session, user, signOut } = useSupabase()
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    router.refresh()
  }

  return (
    <nav className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-lg border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="font-bold text-white">BS</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">
              BloodStrike Mods
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className="flex items-center space-x-2 hover:text-red-400 transition-colors"
            >
              <Home size={20} />
              <span>Home</span>
            </Link>
            <Link 
              href="/store" 
              className="flex items-center space-x-2 hover:text-red-400 transition-colors"
            >
              <Store size={20} />
              <span>Store</span>
            </Link>
            
            {session ? (
              <>
                <Link 
                  href="/upload" 
                  className="flex items-center space-x-2 hover:text-red-400 transition-colors"
                >
                  <Upload size={20} />
                  <span>Upload</span>
                </Link>
                <Link 
                  href="/profile" 
                  className="flex items-center space-x-2 hover:text-red-400 transition-colors"
                >
                  <User size={20} />
                  <span>Profile</span>
                </Link>
                {user?.role === 'admin' && (
                  <Link 
                    href="/management" 
                    className="flex items-center space-x-2 hover:text-red-400 transition-colors"
                  >
                    <Shield size={20} />
                    <span>Management</span>
                  </Link>
                )}
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link 
                  href="/login" 
                  className="flex items-center space-x-2 hover:text-green-400 transition-colors"
                >
                  <LogIn size={20} />
                  <span>Login</span>
                </Link>
                <Link 
                  href="/signup" 
                  className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-pink-600 px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  <UserPlus size={20} />
                  <span>Sign Up</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="flex items-center space-x-2 hover:text-red-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Home size={20} />
                <span>Home</span>
              </Link>
              <Link 
                href="/store" 
                className="flex items-center space-x-2 hover:text-red-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Store size={20} />
                <span>Store</span>
              </Link>
              
              {session ? (
                <>
                  <Link 
                    href="/upload" 
                    className="flex items-center space-x-2 hover:text-red-400 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Upload size={20} />
                    <span>Upload</span>
                  </Link>
                  <Link 
                    href="/profile" 
                    className="flex items-center space-x-2 hover:text-red-400 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User size={20} />
                    <span>Profile</span>
                  </Link>
                  {user?.role === 'admin' && (
                    <Link 
                      href="/management" 
                      className="flex items-center space-x-2 hover:text-red-400 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Shield size={20} />
                      <span>Management</span>
                    </Link>
                  )}
                  <button
                    onClick={handleSignOut}
                    className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors text-left"
                  >
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    href="/login" 
                    className="flex items-center space-x-2 hover:text-green-400 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <LogIn size={20} />
                    <span>Login</span>
                  </Link>
                  <Link 
                    href="/signup" 
                    className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-pink-600 px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <UserPlus size={20} />
                    <span>Sign Up</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}