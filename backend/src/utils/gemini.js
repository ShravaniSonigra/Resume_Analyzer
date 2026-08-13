const { GoogleGenerativeAI } = require('@google/generative-ai')

const buildPrompt = (resumeText) => `You are an ATS resume analyzer. Return ONLY valid JSON with the following fields:
{
  "atsScore": number (0-100),
  "strengths": string[],
  "weaknesses": string[],
  "skillMatch": {
    "matchPercentage": number (0-100),
    "missingKeywords": string[],
    "matchedKeywords": string[]
  },
  "suggestions": string[],
  "analysisNotes": string
}

Resume text:
${resumeText}
`

const analyzeResume = async (resumeText) => {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY')
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

  const result = await model.generateContent(buildPrompt(resumeText))
  const response = await result.response
  const text = response.text()

  const jsonStart = text.indexOf('{')
  const jsonEnd = text.lastIndexOf('}')
  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error('Invalid AI response')
  }

  const jsonText = text.slice(jsonStart, jsonEnd + 1)
  const parsed = JSON.parse(jsonText)
  return {
    atsScore: Math.max(0, Math.min(100, Number(parsed.atsScore || 0))),
    strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
    weaknesses: Array.isArray(parsed.weaknesses) ? parsed.weaknesses : [],
    skillMatch: {
      matchPercentage: Math.max(
        0,
        Math.min(100, Number(parsed.skillMatch?.matchPercentage || 0))
      ),
      missingKeywords: Array.isArray(parsed.skillMatch?.missingKeywords)
        ? parsed.skillMatch.missingKeywords
        : [],
      matchedKeywords: Array.isArray(parsed.skillMatch?.matchedKeywords)
        ? parsed.skillMatch.matchedKeywords
        : [],
    },
    suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
    analysisNotes: typeof parsed.analysisNotes === 'string' ? parsed.analysisNotes : '',
  }
}

module.exports = { analyzeResume }
