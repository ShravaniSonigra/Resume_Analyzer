import { Link } from 'react-router-dom'
import AuthCard from '../components/AuthCard'

const Login = () => {
  return (
    <div className="app-shell relative">
      <div className="noise" />
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-10 px-6 py-12">
        <header className="flex items-center justify-between text-sm uppercase tracking-[0.2em] text-[#7a5137]">
          <span>AI Resume Analyzer</span>
          <Link className="rounded-full border border-[#d8c2ab] bg-[#fdf7ef] px-4 py-2" to="/">
            Back to Analyzer
          </Link>
        </header>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="glass-card rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#7a5137]">Secure Access</p>
            <h1 className="mt-3 text-3xl font-semibold text-[#1f1d1b]">
              Login to manage resume history and insights.
            </h1>
            <p className="mt-4 text-sm text-[#5b4a3d]">
              Your analysis history is stored in MongoDB and only available to your account.
            </p>
          </div>
          <AuthCard />
        </div>
      </div>
    </div>
  )
}

export default Login
