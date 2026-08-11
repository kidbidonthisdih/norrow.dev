import { Plus, MessageSquare, FolderKanban, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function DashboardOverview() {
  return (
    <div className="dashboard-content">
      <div className="dashboard-welcome">
        <h1 className="dashboard-heading">Welcome back</h1>
        <p className="dashboard-subheading">
          Start building with AI or manage your existing projects.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        <Link to="/dashboard/chat" className="dashboard-card-action">
          <div className="dashboard-card-icon">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div className="dashboard-card-content">
            <h2 className="dashboard-card-title">Start AI Chat</h2>
            <p className="dashboard-card-description">Build apps by chatting with AI</p>
          </div>
          <ArrowRight className="dashboard-card-arrow" />
        </Link>

        <Link to="/dashboard/projects" className="dashboard-card-action">
          <div className="dashboard-card-icon">
            <FolderKanban className="w-6 h-6" />
          </div>
          <div className="dashboard-card-content">
            <h2 className="dashboard-card-title">View Projects</h2>
            <p className="dashboard-card-description">Manage your existing projects</p>
          </div>
          <ArrowRight className="dashboard-card-arrow" />
        </Link>

        <Link to="/dashboard/projects" className="dashboard-card-action">
          <div className="dashboard-card-icon">
            <Plus className="w-6 h-6" />
          </div>
          <div className="dashboard-card-content">
            <h2 className="dashboard-card-title">New Project</h2>
            <p className="dashboard-card-description">Create a new project from scratch</p>
          </div>
          <ArrowRight className="dashboard-card-arrow" />
        </Link>
      </div>

      {/* Getting Started */}
      <div className="dashboard-card">
        <div className="dashboard-card-header">
          <h2 className="dashboard-card-title">Getting Started</h2>
          <p className="dashboard-card-description">Quick guide to using NORROW.DEV</p>
        </div>
        <div className="getting-started-steps">
          <div className="step-item">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3 className="step-title">Start an AI Chat</h3>
              <p className="step-description">Describe what you want to build and let AI generate the code for you.</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3 className="step-title">Review & Customize</h3>
              <p className="step-description">Review the generated code and make any customizations you need.</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3 className="step-title">Deploy & Ship</h3>
              <p className="step-description">Deploy your project and share it with the world.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
