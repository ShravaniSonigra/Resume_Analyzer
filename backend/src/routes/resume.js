const express = require('express')
const multer = require('multer')

const auth = require('../middleware/auth')
const ResumeAnalysis = require('../models/ResumeAnalysis')
const { extractTextFromPdf } = require('../utils/pdf')
const { analyzeResume } = require('../utils/gemini')

const router = express.Router()

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
})

router.post('/analyze', auth, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Resume file is required.' })
    }

    const fileType = req.file.mimetype
    const fileName = req.file.originalname

    let extractedText = ''
    if (fileType === 'application/pdf') {
      extractedText = await extractTextFromPdf(req.file.buffer)
    } else if (fileType === 'text/plain') {
      extractedText = req.file.buffer.toString('utf-8')
    } else {
      return res.status(400).json({ message: 'Unsupported file type.' })
    }

    if (!extractedText || extractedText.length < 50) {
      return res.status(400).json({ message: 'Resume text is too short.' })
    }

    const analysis = await analyzeResume(extractedText)

    const saved = await ResumeAnalysis.create({
      user: req.user.id,
      fileName,
      fileType,
      rawText: extractedText.slice(0, 20000),
      atsScore: analysis.atsScore,
      strengths: analysis.strengths,
      weaknesses: analysis.weaknesses,
      skillMatch: analysis.skillMatch,
      suggestions: analysis.suggestions,
      analysisNotes: analysis.analysisNotes,
    })

    return res.status(201).json(saved)
  } catch (error) {
    return res.status(500).json({ message: 'Resume analysis failed.' })
  }
})

router.get('/history', auth, async (req, res) => {
  try {
    const history = await ResumeAnalysis.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .select('-rawText')
    return res.json(history)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch history.' })
  }
})

module.exports = router
