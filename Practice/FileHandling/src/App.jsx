import { useState } from 'react'

function App() {
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    if (!file) {
      setMessage('Choose an image before uploading.')
      return
    }

    const formData = new FormData()
    formData.append('image', file)
    setIsUploading(true)
    setMessage('')

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        body: formData,
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'The upload failed.')
      }

      setMessage(`Uploaded ${result.file.originalname} successfully.`)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'The upload failed.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-slate-100">
      <section className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <h1 className="text-2xl font-semibold">Upload an image</h1>
        <p className="mt-2 text-sm text-slate-400">
          Select an image to send it to the server.
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              htmlFor="image"
            >
              Image file
            </label>
            <input
              className="block w-full cursor-pointer rounded-lg border border-slate-700 bg-slate-950 text-sm text-slate-300 file:mr-4 file:border-0 file:bg-slate-800 file:px-4 file:py-3 file:text-slate-100 hover:file:bg-slate-700"
              id="image"
              type="file"
              accept="image/*"
              onChange={(event) => {
                setFile(event.target.files?.[0] ?? null)
                setMessage('')
              }}
              required
            />
          </div>

          <button
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            type="submit"
            disabled={!file || isUploading}
          >
            {isUploading ? 'Uploading...' : 'Send file'}
          </button>
        </form>

        {message && (
          <p className="mt-4 text-sm text-slate-300" role="status" aria-live="polite">
            {message}
          </p>
        )}
      </section>
    </main>
  )
}

export default App
