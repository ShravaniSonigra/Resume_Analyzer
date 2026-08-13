const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const authRoutes = require('./src/routes/auth')
const resumeRoutes = require('./src/routes/resume')

const app = express()

app.use(cors())
app.use(express.json({ limit: '2mb' }))

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'no-referrer')
  next()
})

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'AI Resume Analyzer API' })
})

app.use('/api/auth', authRoutes)
app.use('/api/resumes', resumeRoutes)

const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI

if (!MONGO_URI) {
  console.error('Missing MONGO_URI in environment')
  process.exit(1)
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  })
