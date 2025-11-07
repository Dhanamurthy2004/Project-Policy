import React from 'react'
import PolicyDashboard from './components/PolicyDashboard'

export default function App(){
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Project Public Policy — Advanced</h1>
        <nav className="space-x-4 text-sm text-slate-600">
          <a href="#dashboard">Dashboard</a>
          <a href="#insights">Insights</a>
          <a href="#export">Export</a>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto p-6">
        <PolicyDashboard />
      </main>
    </div>
  )
}
