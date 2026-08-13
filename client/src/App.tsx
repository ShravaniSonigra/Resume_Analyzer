import { useNavigate } from 'react-router-dom'
import UploadCard from './components/UploadCard'

function App() {
  const navigate = useNavigate()
  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="app-shell relative">
      <div className="noise" />
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-10">
        <header className="flex flex-col gap-6 fade-up">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[#d8c2ab] bg-[#fdf7ef] px-5 py-3 text-sm uppercase tracking-[0.2em] text-[#7a5137]">
            <span>AI Resume Analyzer</span>
            <div className="flex items-center gap-4">
              <span>Gemini 2.5 Flash</span>
              <button
                className="rounded-full border border-[#7a5137] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a5137]"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </div>
          <div className="grid gap-6 fade-up delay-1">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <UploadCard />
              <div className="grid gap-4">
                {[
                  { title: 'ATS Score', value: '82/100', detail: 'Strong clarity, lacks quantified impact.' },
                  { title: 'Skill Match', value: '74%', detail: 'Missing keywords: GraphQL, Docker, CI/CD.' },
                  { title: 'Weaknesses', value: '3', detail: 'Add metrics, shorten summary, refine formatting.' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between rounded-2xl border border-[#e7d7c5] bg-white px-4 py-3"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#7a5137]">{item.title}</p>
                      <p className="text-sm text-[#5b4a3d]">{item.detail}</p>
                    </div>
                    <span className="text-lg font-semibold text-[#1f1d1b]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-3 fade-up delay-2">
          {[
            {
              title: 'Strengths & Weaknesses',
              detail: 'Clear bullets on what stands out and what to improve next.',
            },
            {
              title: 'Skill Match Analysis',
              detail: 'Compare resume to target role requirements and missing keywords.',
            },
            {
              title: 'ATS Score Breakdown',
              detail: 'Section-by-section scoring for formatting, impact, and relevance.',
            },
          ].map((item) => (
            <div key={item.title} className="glass-card rounded-3xl p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7a5137]">{item.title}</p>
              <p className="mt-3 text-base text-[#5b4a3d]">{item.detail}</p>
            </div>
          ))}
        </section>

        <section className="glass-card rounded-[32px] p-8 fade-up delay-3">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#7a5137]">Workflow</p>
              <h2 className="mt-2 text-3xl font-semibold text-[#1f1d1b]">
                From upload to AI insight in seconds.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-[#5b4a3d]">
              {['Upload', 'Extract', 'Analyze', 'Score', 'Improve'].map((step) => (
                <span
                  key={step}
                  className="rounded-full border border-[#d9c4ae] bg-[#fdf7ef] px-4 py-2"
                >
                  {step}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#ead9c8] bg-white p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7a5137]">Strength highlight</p>
              <p className="mt-3 text-base text-[#5b4a3d]">
                Strong leadership framing and clear progression. Consider adding measurable outcomes to each role.
              </p>
            </div>
            <div className="rounded-2xl border border-[#ead9c8] bg-white p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#7a5137]">Suggested improvements</p>
              <p className="mt-3 text-base text-[#5b4a3d]">
                Add quantified metrics, tailor skills for target role keywords, and tighten summary to 3 lines.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
