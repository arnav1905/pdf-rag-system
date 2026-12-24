
import { useEffect, useRef } from 'react'
import { Bot, Sparkles } from 'lucide-react'

import MessageBubble from './MessageBubble'
import ChatInput from './ChatInput'

function ChatWindow({
  messages,
  onSend,
  isLoading,
  documentUploaded
}) {
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    })
  }, [messages, isLoading])

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-8">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 text-indigo-400 flex items-center justify-center mb-5">
              <Bot size={32} />
            </div>

            <h2 className="text-2xl font-semibold mb-3">
              How can I help you?
            </h2>

            <p className="text-gray-400 text-sm max-w-md leading-6">
              {documentUploaded
                ? 'Your PDF is ready. Ask me anything about its content.'
                : 'Upload a PDF document to get started with AI-powered question answering.'}
            </p>

            {documentUploaded && (
              <div className="mt-6 flex items-center gap-2 text-xs text-indigo-300 bg-accent/10 px-4 py-2 rounded-full">
                <Sparkles size={14} />
                Ask your first question
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            {messages.map((message, index) => (
              <MessageBubble
                key={message.id || index}
                message={message}
              />
            ))}

            {isLoading && (
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-accent/20 text-indigo-300 flex items-center justify-center">
                  <Bot size={18} />
                </div>

                <div className="px-5 py-4 rounded-2xl bg-dark-card border border-dark-border">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:150ms]" />
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="p-4 md:px-8 md:pb-6">
        <div className="max-w-4xl mx-auto">
          <ChatInput
            onSend={onSend}
            disabled={isLoading || !documentUploaded}
          />

          {!documentUploaded && (
            <p className="text-center text-xs text-gray-500 mt-3">
              Upload a PDF before asking questions.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ChatWindow
