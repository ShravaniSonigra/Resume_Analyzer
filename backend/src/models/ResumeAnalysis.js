const mongoose = require('mongoose')

const ResumeAnalysisSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fileName: { type: String, required: true },
    fileType: { type: String, required: true },
    rawText: { type: String, required: true },
    atsScore: { type: Number, required: true },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    skillMatch: {
      matchPercentage: { type: Number, required: true },
      missingKeywords: [{ type: String }],
      matchedKeywords: [{ type: String }],
    },
    suggestions: [{ type: String }],
    analysisNotes: { type: String },
  },
  { timestamps: true }
)

module.exports = mongoose.model('ResumeAnalysis', ResumeAnalysisSchema)
