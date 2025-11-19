const Groq = require("groq-sdk");
const dotenv = require('dotenv');
dotenv.config();
const Content = require("../models/content");
const User = require("../models/userSchema");
const Questions = require("../models/questionsSchema");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function getRecommendations(req, res) {
  try {
    const id = req.user.id;

    const userLocation = await User.findById(id).select("location");
    const location = userLocation?.location || "Unknown";

    console.log("User Location:", location);

    const existing = await Content.findOne({ userId: id });

    if (existing) {
      await Content.deleteOne({ userId: id });
    }

    const userAnswers = req.body;

    // Store the raw Q&A for record
    await Questions.create({
      userId: id,
      questions: userAnswers
    });

    // Build final prompt with correct location variable
    const prompt = `
You are an expert job recommendation engine for blue-collar and entry-level workers in India.

Use the user's answers AND their location to recommend jobs that match their background, skills, and travel limits.

USER_ANSWERS:
${JSON.stringify(userAnswers)}

USER_LOCATION:
"${location}"

========================
LOCATION RULES
========================
All job addresses MUST be in or near:
"${location}"

Pick ONLY realistic nearby areas from the same city unless the user selected "Willing to relocate".

========================
YOUR OUTPUT JSON FORMAT
========================
{
  "jobs": [
    {
      "title": "string",
      "organization": "real Indian company",
      "address": "locality + area + city (near user's location)",
      "salary": "unique range within user expectation",
      "skills": ["skill1", "skill2"]
    }
  ],
  "roadmaps": [
    {
      "title": "job title",
      "steps": ["step1", "step2"],
      "resources": [
        { "name": "string", "type": "video|course|article|website", "url": "https://..." }
      ]
    }
  ]
}

========================
STRICT RULES
========================
- Generate 15–20 jobs.
- Salary MUST vary per job.
- All addresses MUST be near "${location}".
- Roadmaps MUST contain real working links.
- Output ONLY valid JSON.
    `;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "Return only valid JSON." },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" }
    });

    const rawContent = completion.choices[0].message.content;

    let parsed;
    try {
      parsed = JSON.parse(rawContent);
    } catch (err) {
      console.error("JSON Parse Error:", err);
      return res.status(500).json({
        error: "Failed to parse LLM response",
        raw: rawContent
      });
    }

    await Content.create({
      userId: id,
      jobs: parsed.jobs,
      roadmaps: parsed.roadmaps
    });

    return res.json({ success: true, data: parsed });

  } catch (error) {
    console.error("Error getting recommendations:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}


const getResponses = async (req, res) => {
  try {
    const id = req.user.id;
    const userQuestions = await Content.findOne({ userId: id });
    if (!userQuestions) {
      return res.status(404).json({ message: "No responses found for this user" });
    }
    console.log("User Questions:", userQuestions);
    return res.status(200).json({ success: true, data: { 
  jobs: userQuestions.jobs,
  roadmaps: userQuestions.roadmaps
} });
  }
  catch (error) {
    console.error("Error fetching responses:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { getRecommendations, getResponses };
