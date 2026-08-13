import { useState } from 'react'
import { API_URL } from '../config/api'

const UploadCard = () => {
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<{
    atsScore?: number
    strengths?: string[]
    weaknesses?: string[]
  } | null>(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    if (!file) {
      setMessage('Please choose a resume file.')
      return
    }

    const token = localStorage.getItem('token')
    if (!token) {
      setMessage('Please login first.')
      return
    }

    setLoading(true)
    setMessage('')
    try {
      const form = new FormData()
      form.append('resume', file)

      const res = await fetch(`${API_URL}/api/resumes/analyze`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.message || 'Analysis failed')
      }
      setResult(data)
      setMessage('Analysis complete.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass-card rounded-[32px] p-6">
      <div className="rounded-2xl border border-dashed border-[#cfae8c] bg-[#fdf7ef] p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[#7a5137]">Upload resume</p>
        <h2 className="mt-2 text-2xl font-semibold text-[#1f1d1b]">PDF or TXT</h2>
        <p className="mt-2 text-sm text-[#6b5b4a]">
          Drag & drop your resume or browse files. We extract text securely and analyze with AI.
        </p>
        <div className="mt-5 rounded-xl border border-[#e5d2bf] bg-white px-4 py-3 text-sm text-[#7a5137]">
          {file ? file.name : 'Accepted formats: .pdf, .txt'}
        </div>
        <input
          type="file"
          accept=".pdf,.txt"
          className="mt-4 block w-full text-sm"
          onChange={(event) => setFile(event.target.files?.[0] || null)}
        />
        <button
          className="mt-6 w-full rounded-xl bg-[#7a5137] px-4 py-3 text-sm font-semibold text-[#fdf7ef]"
          onClick={submit}
          disabled={loading}
        >
          {loading ? 'Analyzing...' : 'Analyze resume'}
        </button>
        {message && <p className="mt-3 text-sm text-[#7a5137]">{message}</p>}
      </div>
      {result && (
        <div className="mt-6 rounded-2xl border border-[#ead9c8] bg-white p-5 text-sm text-[#5b4a3d]">
          <p className="text-xs uppercase tracking-[0.2em] text-[#7a5137]">Latest result</p>
          <p className="mt-2 text-lg font-semibold text-[#1f1d1b]">ATS Score: {result.atsScore}</p>
          <p className="mt-2">Strengths: {result.strengths?.slice(0, 2).join(', ')}</p>
          <p className="mt-1">Weaknesses: {result.weaknesses?.slice(0, 2).join(', ')}</p>
        </div>
      )}
    </div>
  )
}

export default UploadCard
