const express = require('express')
const path = require('path')
const fs = require('fs')
const archiver = require('archiver')
const app = express()
const PORT = process.env.PORT || 3000

// Simple demo policies endpoint
app.get('/api/policies', (req, res) => {
  res.json([
    {id:1, title:'Clean Energy Incentives', category:'Energy', summary:'Incentive program for solar adoption.'},
    {id:2, title:'Urban Transport Plan', category:'Transport', summary:'Sustainable transport roadmap.'}
  ])
})

// Serve the frontend static if built (optional)
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')))

// Export a zip of the project for download
app.get('/api/export/zip', (req, res) => {
  const projectRoot = path.join(__dirname, '..')
  res.setHeader('Content-Disposition', 'attachment; filename=Project_Public_Policy_Advanced.zip')
  res.setHeader('Content-Type', 'application/zip')

  const archive = archiver('zip', { zlib: { level: 9 }})
  archive.on('error', err => { throw err })
  archive.pipe(res)
  // exclude node_modules if present
  archive.glob('**/*', { cwd: projectRoot, ignore: ['**/node_modules/**', '**/.git/**'] })
  archive.finalize()
})

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`))
