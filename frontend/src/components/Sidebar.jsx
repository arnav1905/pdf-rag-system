
import { FileText, MessageSquare, Plus, PanelLeftClose } from 'lucide-react'

function Sidebar({ onNewChat, isOpen, onToggle }) {
  return (
    <aside
      className={`h-screen bg-[#0E1421] border-r border-dark-border flex flex-col transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-0 overflow-hidden'
      }`}
    >
      <div className="h-16 px-5 flex items-center justify-between border-b border-dark-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center">
            <FileText size={20} />
          </div>
          <span className="font-semibold text-lg whitespace-nowrap">
            PDF Assistant
          </span>
        </div>

        <button
          onClick={onToggle}
          className="text-gray-400 hover:text-white"
          title="Close sidebar"
        >
          <PanelLeftClose size={19} />
        </button>
      </div>

      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-accent hover:bg-accent-hover transition-colors text-sm font-medium"
        >
          <Plus size={18} />
          New conversation
        </button>
      </div>

      <div className="px-5 mt-4">
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-4">
          Workspace
        </p>

        <div className="flex items-center gap-3 text-gray-400 text-sm">
          <MessageSquare size={17} />
          <span>PDF conversations</span>
        </div>
      </div>

      <div className="mt-auto p-5 border-t border-dark-border">
        <p className="text-xs text-gray-500">
          AI-powered document assistant
        </p>
        <p className="text-xs text-gray-600 mt-1">
          Powered by RAG technology
        </p>
      </div>
    </aside>
  )
}

export default Sidebar
