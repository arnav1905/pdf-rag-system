
import { PanelLeftOpen, Sparkles, ShieldCheck } from 'lucide-react'

function Header({ isSidebarOpen, onToggleSidebar, filename }) {
  return (
    <header className="h-16 px-6 border-b border-dark-border flex items-center justify-between bg-[#0E1421]">
      <div className="flex items-center gap-4">
        {!isSidebarOpen && (
          <button
            onClick={onToggleSidebar}
            className="text-gray-400 hover:text-white"
            title="Open sidebar"
          >
            <PanelLeftOpen size={20} />
          </button>
        )}

        <div>
          <h2 className="text-sm font-semibold text-white">
            Document Workspace
          </h2>

          <p className="text-xs text-gray-500">
            {filename || 'No document uploaded'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-card border border-dark-border">
          <ShieldCheck size={15} className="text-green-400" />
          <span className="text-xs text-gray-300">
            
          </span>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/10 text-indigo-300">
          <Sparkles size={15} />
          <span className="text-xs font-medium"></span>
        </div>
      </div>
    </header>
  )
}

export default Header
