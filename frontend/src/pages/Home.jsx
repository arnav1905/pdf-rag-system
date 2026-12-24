
import { useState } from 'react'
import { FileText } from 'lucide-react'

import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import UploadArea from '../components/UploadArea'
import ChatWindow from '../components/ChatWindow'

import { uploadPDF, askQuestion } from '../services/api'

function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const [documentId, setDocumentId] = useState(null)
  const [filename, setFilename] = useState('')

  const [isUploading, setIsUploading] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const [messages, setMessages] = useState([])

  // Upload PDF
  const handleUpload = async (file) => {
    setIsUploading(true)

    try {
      const result = await uploadPDF(file)

      setDocumentId(result.document_id)
      setFilename(result.filename)
      setMessages([])

      return result
    } finally {
      setIsUploading(false)
    }
  }

  // Send question
  const handleSend = async (question) => {
    if (!documentId || isLoading) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: question
    }

    setMessages((previous) => [...previous, userMessage])
    setIsLoading(true)

    try {
      const result = await askQuestion(question, documentId)

      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: result.answer,
        sources: result.sources || []
      }

      setMessages((previous) => [...previous, assistantMessage])
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content:
            error.response?.data?.detail ||
            'Something went wrong. Please try again.',
          sources: []
        }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  // Start a new conversation
  const handleNewChat = () => {
    setMessages([])
  }

  return (
    <div className="h-screen flex overflow-hidden bg-dark text-white">

      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onNewChat={handleNewChat}
      />

      <main className="flex-1 min-w-0 flex flex-col">

        <Header
          isSidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(true)}
          filename={filename}
        />

        {!documentId ? (
          <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-6">

            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 text-indigo-400 flex items-center justify-center mx-auto mb-5">
                <FileText size={32} />
              </div>

              <h1 className="text-3xl font-bold mb-3">
                Chat with your PDF
              </h1>

              <p className="text-gray-400 text-sm max-w-lg">
                Upload your document and let AI help you
                understand, explore and find information
                from its contents.
              </p>
            </div>

            <UploadArea
              onUpload={handleUpload}
              isUploading={isUploading}
              uploaded={Boolean(documentId)}
            />

          </div>
        ) : (
          <ChatWindow
            messages={messages}
            onSend={handleSend}
            isLoading={isLoading}
            documentUploaded={Boolean(documentId)}
          />
        )}

      </main>
    </div>
  )
}

export default Home
