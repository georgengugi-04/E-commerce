import { useState } from 'react'
import { api } from '../lib/api.js'

export default function ImageRecognition() {
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setPreview(URL.createObjectURL(file))
    setResult(null)
    setError(null)
    setLoading(true)
    try {
      const data = await api.recognizeImage(file)
      setResult(data)
    } catch {
      setError('Could not analyze that image. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="border border-[var(--rule)] p-6 bg-[var(--parchment)]">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--brass-dim)] mb-3">
        Image recognition
      </p>
      <label className="block cursor-pointer text-sm text-[var(--ink-70)] border border-dashed border-[var(--rule)] px-4 py-6 text-center hover:border-[var(--brass)] transition-colors">
        {preview ? 'Choose a different image' : 'Upload an image to analyze'}
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </label>

      {preview && (
        <img src={preview} alt="Selected upload preview" className="mt-4 max-h-48 w-full object-cover" />
      )}

      {loading && <p className="mt-3 text-sm text-[var(--ink-50)] font-mono">Analyzing…</p>}
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

      {result && (
        <div className="mt-4 text-sm">
          <p className="text-[var(--ink-70)] mb-1">Labels:</p>
          <ul className="flex flex-wrap gap-2">
            {result.labels.map((label) => (
              <li key={label} className="px-2 py-1 bg-[var(--parchment-dim)] font-mono text-xs">
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
