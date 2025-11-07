import React, {useState, useEffect} from 'react'
import axios from 'axios'

export default function PolicyDashboard(){
  const [policies, setPolicies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    // backend sample endpoint - if backend running locally, it'll fetch; otherwise fallback to demo data
    axios.get('/api/policies').then(res=>{
      setPolicies(res.data || [])
    }).catch(()=>{
      // fallback demo
      setPolicies([
        {id:1, title: 'Clean Energy Incentives', category:'Energy', summary:'Incentive program for solar adoption.'},
        {id:2, title: 'Urban Transport Plan', category:'Transport', summary:'Sustainable transport roadmap.'}
      ])
    }).finally(()=>setLoading(false))
  },[])

  return (
    <section id="dashboard" className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-2 p-6 bg-white rounded-2xl shadow">
          <h2 className="text-xl font-medium mb-4">Policy Explorer</h2>
          {loading ? <p>Loading…</p> : (
            <div className="space-y-4">
              {policies.map(p => (
                <article key={p.id} className="p-4 border rounded">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-slate-600">{p.category}</p>
                  <p className="mt-2 text-slate-700">{p.summary}</p>
                </article>
              ))}
            </div>
          )}
        </div>
        <aside className="p-6 bg-white rounded-2xl shadow">
          <h3 className="font-medium">Quick Actions</h3>
          <div className="mt-4 space-y-3">
            <button className="w-full py-2 rounded bg-sky-600 text-white">Import Policies (CSV)</button>
            <a href="/api/export/zip" className="block w-full text-center py-2 rounded border">Download Project ZIP</a>
          </div>
        </aside>
      </div>
    </section>
  )
}
