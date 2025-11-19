import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { getMe, isAuthenticated } from '@/lib/api'

function ProtectedRoute({ children }) {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      // First check if token exists
      if (!isAuthenticated()) {
        setIsAuthorized(false)
        setIsLoading(false)
        return
      }

      // Then validate token with backend
      try {
        await getMe()
        setIsAuthorized(true)
      } catch (error) {
        // Token is invalid or expired
        setIsAuthorized(false)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthorized) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

export default ProtectedRoute

