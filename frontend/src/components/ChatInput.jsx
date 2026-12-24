
import { useState } from 'react'
import { Send, Paperclip } from 'lucide-react'

function ChatInput({ onSend, disabled }) {
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const question = message.trim()

    if (!question || disabled) return

    onSend(question)
    setMessage('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-3 p-3 rounded-2xl bg-dark-card border border-dark-border focus-within:border-accent transition-colors"
    >
      <div className="flex-1">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSubmit(e)
            }
          }}
          placeholder="Ask anything about your PDF..."
          rows={1}
          disabled={disabled}
          className="w-full bg-transparent text-sm text-white placeholder-gray-500 outline-none resize-none py-2 px-2 max-h-32"
        />

        <div className="flex items-center gap-2 px-2 mt-2">
          <Paperclip size={14} className="text-gray-500" />
          <span className="text-xs text-gray-500">
            Ask questions based on your uploaded document
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={!message.trim() || disabled}
        className="w-10 h-10 flex-shrink-0 rounded-xl bg-accent hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
        title="Send message"
      >
        <Send size={17} />
      </button>
    </form>
  )
}

export default ChatInput
