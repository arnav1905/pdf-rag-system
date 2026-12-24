
import ReactMarkdown from 'react-markdown'
import { Bot, User, FileText } from 'lucide-react'

function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  return (
    <div
      className={`flex gap-3 mb-6 ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      <div
        className={`w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center ${
          isUser
            ? 'bg-indigo-500/20 text-indigo-300'
            : 'bg-accent/20 text-indigo-300'
        }`}
      >
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>

      <div
        className={`max-w-[85%] rounded-2xl px-5 py-4 ${
          isUser
            ? 'bg-accent text-white rounded-tr-sm'
            : 'bg-dark-card border border-dark-border text-gray-200 rounded-tl-sm'
        }`}
      >
        <div className="text-sm leading-7 break-words">
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className="prose prose-invert prose-sm max-w-none">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>

        {!isUser && message.sources?.length > 0 && (
          <div className="mt-5 pt-4 border-t border-dark-border">
            <p className="text-xs font-semibold text-gray-400 mb-3 flex items-center gap-2">
              <FileText size={14} />
              Sources from PDF
            </p>

            <div className="flex flex-wrap gap-2">
              {message.sources.map((source, index) => (
                <span
                  key={index}
                  title={source.content}
                  className="px-3 py-1.5 rounded-lg bg-[#202B3D] text-xs text-indigo-300"
                >
                  Page {source.page_number}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MessageBubble
