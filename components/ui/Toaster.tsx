'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
  id: string
  type: ToastType
  title: string
  message?: string
}

interface ToastContextType {
  addToast: (toast: Omit<Toast, 'id'>) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  const addToast = (toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts(prev => [...prev, { ...toast, id }])
    setTimeout(() => removeToast(id), 5000)
  }

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-400" />,
    error: <AlertCircle className="w-5 h-5 text-red-400" />,
    info: <Info className="w-5 h-5 text-blue-400" />,
    warning: <AlertTriangle className="w-5 h-5 text-yellow-400" />,
  }

  return (
    <>
      <ToastContext.Provider value={{ addToast }}>
        <div className="fixed top-4 right-4 z-50 space-y-4">
          {toasts.map(toast => (
            <div
              key={toast.id}
              className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-4 min-w-[300px] transform transition-all duration-300 animate-in slide-in-from-right"
            >
              <div className="flex items-start space-x-3">
                {icons[toast.type]}
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{toast.title}</h3>
                  {toast.message && (
                    <p className="text-sm text-gray-300 mt-1">{toast.message}</p>
                  )}
                </div>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="text-gray-400 hover:text-gray-200 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </ToastContext.Provider>
    </>
  )
}

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within Toaster')
  }
  return context
}