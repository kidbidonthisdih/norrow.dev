import { Outlet, Link, useLocation } from 'react-router-dom'
import { MeshBackground } from './MeshBackground'
import { Header } from './Header'
import { 
  LayoutDashboard, 
  FolderKanban, 
  CreditCard, 
  Settings, 
  LifeBuoy,
  MessageSquare,
  Menu,
  X,
  LogOut
} from 'lucide-react'
import { useState } from 'react'
import { supabase } from '../lib/supabase/client'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Projects', href: '/dashboard/projects', icon: FolderKanban },
  { name: 'AI Chat', href: '/dashboard/chat', icon: MessageSquare },
  { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  { name: 'Support', href: '/dashboard/support', icon: LifeBuoy },
]

export function DashboardShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut()
      window.location.href = '/'
    }
  }

  return (
    <div className="app">
      <MeshBackground />
      <div className="landing">
        <Header />
        <div className="dashboard-layout">
          {/* Mobile menu button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {sidebarOpen ? <X /> : <Menu />}
          </button>

          {/* Sidebar */}
          <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
            <nav className="dashboard-nav">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`dashboard-nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className="dashboard-nav-icon" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
            
            <div className="dashboard-sidebar-footer">
              <button 
                onClick={handleLogout}
                className="dashboard-nav-item logout-btn"
              >
                <LogOut className="dashboard-nav-icon" />
                Sign out
              </button>
            </div>
          </aside>

          {/* Main content */}
          <main className="dashboard-main">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
