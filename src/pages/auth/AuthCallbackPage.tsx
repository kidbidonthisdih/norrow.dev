import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase/client'
import { identifyUser, trackEvent } from '../../lib/analytics/posthog'
import { MeshBackground } from '../../components/MeshBackground'

export function AuthCallbackPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        if (!supabase) {
          throw new Error('Supabase is not configured.')
        }

        // Handle OAuth callback from URL hash
        const hashParams = new URLSearchParams(window.location.hash.substring(1))
        const accessToken = hashParams.get('access_token')
        const error = hashParams.get('error')
        const errorDescription = hashParams.get('error_description')

        if (error) {
          console.error('OAuth error:', error, errorDescription)
          navigate('/login')
          return
        }

        if (accessToken) {
          // Set the session from the URL
          const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: hashParams.get('refresh_token') || '',
          })
          
          if (sessionError) throw sessionError
          
          if (sessionData.session?.user) {
            identifyUser(sessionData.session.user.id, {
              email: sessionData.session.user.email,
            })
            trackEvent('user_logged_in')
            navigate('/dashboard')
            return
          }
        }

        // Fallback: check for existing session
        const { data, error: sessionError } = await supabase.auth.getSession()
        
        if (sessionError) throw sessionError

        if (data.session?.user) {
          identifyUser(data.session.user.id, {
            email: data.session.user.email,
          })
          trackEvent('user_logged_in')
          navigate('/dashboard')
        } else {
          navigate('/login')
        }
      } catch (error) {
        console.error('Auth callback error:', error)
        navigate('/login')
      }
    }

    handleAuthCallback()
  }, [navigate])

  return (
    <div className="app">
      <MeshBackground />
      <div className="landing">
        <div className="auth-page">
          <div className="auth-card">
            <div className="text-center">
              <div className="auth-loading" />
              <p className="auth-subtitle">Completing authentication...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
