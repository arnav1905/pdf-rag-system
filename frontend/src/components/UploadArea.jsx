
import { useRef, useState } from 'react'
import { Upload, FileText, X, LoaderCircle } from 'lucide-react'

function UploadArea({ onUpload, isUploading, uploaded }) {
  const fileInputRef = useRef(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [error, setError] = useState('')

  const handleFile = (file) => {
    setError('')

    if (!file) return

    if (file.type !== 'application/pdf') {
      setError('Please select a PDF file.')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('PDF size must not exceed 10 MB.')
      return
    }

    setSelectedFile(file)
  }

  const handleUpload = async () => {
    if (!selectedFile) return

    setError('')

    try {
      await onUpload(selectedFile)
      setSelectedFile(null)
    } catch (err) {
      setError(
        err.response?.data?.detail || 'PDF upload failed. Please try again.'
      )
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          handleFile(e.dataTransfer.files[0])
        }}
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-dark-border hover:border-accent rounded-2xl p-10 text-center cursor-pointer transition-all bg-dark-card/50"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />

        <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/10 text-indigo-400 flex items-center justify-center mb-5">
          <Upload size={30} />
        </div>

        <h3 className="text-lg font-semibold mb-2">
          Upload your PDF
        </h3>

        <p className="text-sm text-gray-400">
          Drag and drop your PDF here, or click to browse
        </p>

        <p className="text-xs text-gray-500 mt-3">
          PDF files only · Maximum size 10 MB
        </p>
      </div>

      {selectedFile && (
        <div className="mt-4 p-4 rounded-xl border border-dark-border bg-dark-card flex items-center gap-3">
          <FileText className="text-indigo-400" size={24} />

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {selectedFile.name}
            </p>
            <p className="text-xs text-gray-500">
              {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation()
              setSelectedFile(null)
            }}
            className="text-gray-400 hover:text-white"
            disabled={isUploading}
          >
            <X size={18} />
          </button>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-400 mt-3">{error}</p>
      )}

      {selectedFile && (
        <button
          onClick={handleUpload}
          disabled={isUploading}
          className="w-full mt-4 py-3 rounded-xl bg-accent hover:bg-accent-hover disabled:opacity-50 flex items-center justify-center gap-2 font-medium transition-colors"
        >
          {isUploading ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Processing PDF...
            </>
          ) : (
            <>
              <Upload size={18} />
              Upload and process PDF
            </>
          )}
        </button>
      )}

      {uploaded && (
        <p className="text-sm text-green-400 text-center mt-4">
          PDF uploaded successfully!
        </p>
      )}
    </div>
  )
}

export default UploadArea
