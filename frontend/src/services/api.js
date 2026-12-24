
import axios from 'axios'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Upload PDF
export const uploadPDF = async (file) => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await api.post('/api/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })

  return response.data
}

// Ask a question about uploaded PDF
export const askQuestion = async (question, documentId) => {
  const response = await api.post('/api/chat', {
    question: question,
    document_id: documentId
  })

  return response.data
}

export default api
