export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          username: string
          avatar_url: string | null
          role: 'user' | 'admin'
          download_count: number
          last_download_date: string | null
          created_at: string
        }
        Insert: {
          id: string
          username: string
          avatar_url?: string | null
          role?: 'user' | 'admin'
          download_count?: number
          last_download_date?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          username?: string
          avatar_url?: string | null
          role?: 'user' | 'admin'
          download_count?: number
          last_download_date?: string | null
          created_at?: string
        }
      }
      mods: {
        Row: {
          id: string
          name: string
          author: string
          download_link: string
          key_link: string | null
          price: 'free' | 'paid'
          key_durability: string
          mod_durability: string
          author_contact: Json
          architecture: '32-bit' | '64-bit' | 'both'
          description: string
          features: string[]
          status: 'pending' | 'active' | 'inactive'
          key_status: 'active' | 'expired' | 'permanent'
          downloads: number
          user_id: string
          created_at: string
          approved_at: string | null
        }
        Insert: {
          id?: string
          name: string
          author: string
          download_link: string
          key_link?: string | null
          price: 'free' | 'paid'
          key_durability: string
          mod_durability: string
          author_contact: Json
          architecture: '32-bit' | '64-bit' | 'both'
          description: string
          features: string[]
          status?: 'pending' | 'active' | 'inactive'
          key_status?: 'active' | 'expired' | 'permanent'
          downloads?: number
          user_id: string
          created_at?: string
          approved_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          author?: string
          download_link?: string
          key_link?: string | null
          price?: 'free' | 'paid'
          key_durability?: string
          mod_durability?: string
          author_contact?: Json
          architecture?: '32-bit' | '64-bit' | 'both'
          description?: string
          features?: string[]
          status?: 'pending' | 'active' | 'inactive'
          key_status?: 'active' | 'expired' | 'permanent'
          downloads?: number
          user_id?: string
          created_at?: string
          approved_at?: string | null
        }
      }
      comments: {
        Row: {
          id: string
          content: string
          user_id: string
          mod_id: string
          created_at: string
        }
        Insert: {
          id?: string
          content: string
          user_id: string
          mod_id: string
          created_at?: string
        }
        Update: {
          id?: string
          content?: string
          user_id?: string
          mod_id?: string
          created_at?: string
        }
      }
      downloads: {
        Row: {
          id: string
          user_id: string | null
          mod_id: string
          ip_address: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          mod_id: string
          ip_address: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          mod_id?: string
          ip_address?: string
          created_at?: string
        }
      }
    }
  }
}