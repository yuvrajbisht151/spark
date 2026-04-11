import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const ideasPath = path.join(process.cwd(), "data", "ideas.json")

function generateAIScore(title: string, description: string, problem: string): number {
  let score = 5.0
  if (title.length > 10) score += 0.5
  if (description.length > 100) score += 1.0
  if (problem.length > 50) score += 0.8
  const keywords = ["AI", "platform", "app", "students", "campus", "solution", "innovative", "smart", "automated"]
  const combinedText = (title + description + problem).toLowerCase()
  keywords.forEach((kw) => { if (combinedText.includes(kw.toLowerCase())) score += 0.2 })
  return Math.min(Math.round(Math.min(score, 10) * 10) / 10, 9.8)
}

function generateAIFeedback(category: string, stage: string): string[] {
  const feedbackMap: Record<string, string[]> = {
    Education: [
      "Strong problem-solution fit in the EdTech space with growing demand",
      "Consider partnerships with universities for faster user acquisition",
      "Add gamification elements to increase student engagement and retention",
    ],
    Health: [
      "Healthcare solutions for students have strong institutional support potential",
      "Ensure data privacy compliance from the beginning",
      "Peer support features can significantly reduce CAC in college networks",
    ],
    FinTech: [
      "FinTech solutions for students have high viral growth potential",
      "UPI integration is a strong differentiator in the Indian market",
      "Consider a freemium model with premium analytics for power users",
    ],
    Business: [
      "B2B angle could accelerate revenue generation significantly",
      "Focus on 2-3 pilot cities before scaling nationally",
      "Strong networking effects will drive organic growth over time",
    ],
    Sustainability: [
      "ESG-focused ideas are increasingly attracting institutional funding",
      "Gamification of sustainability actions shows strong engagement metrics",
      "University administration partnerships can provide built-in user base",
    ],
    Technology: [
      "Technical differentiation is clear and defensible in this space",
      "Consider open-source components to build developer community",
      "AI-powered features can command premium pricing in enterprise deals",
    ],
  }

  const stageFeedback: Record<string, string> = {
    idea: "Validate your core assumption with 20+ user interviews before building",
    prototype: "Focus on 1 core feature and get 50 active users before expanding",
    mvp: "You have strong foundation — focus on retention metrics now",
    funding: "Prepare a clear financial model and 18-month roadmap for investors",
  }

  const base = feedbackMap[category] || feedbackMap["Technology"]
  return [...base.slice(0, 2), stageFeedback[stage] || stageFeedback["idea"]]
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const raw = fs.readFileSync(ideasPath, "utf-8")
    const ideasData = JSON.parse(raw)
    const ideaId = Date.now().toString()

    const newIdea = {
      id: ideaId,
      title: body.title,
      description: body.description,
      category: body.category,
      tagline: body.tagline || "",
      problem: body.problem || "",
      audience: body.audience || "",
      ideaStage: body.stage || "",
      studentName: "You",
      upvotes: 0,
      stage: "new",
      discussionCount: 0,
      hasUpvoted: false,
      hasPatent: body.hasPatent || false,
      patentNumber: body.patentNumber || "",
      patentStatus: body.patentStatus || "",
      documents: body.documents || [],
      createdAt: new Date().toISOString().split("T")[0],
      visibility: body.visibility || "public",
      allowedCommunity: body.allowedCommunity || "",
    }

    ideasData.ideas.push(newIdea)
    fs.writeFileSync(ideasPath, JSON.stringify(ideasData, null, 2))

    const aiScore = generateAIScore(body.title, body.description || "", body.problem || "")
    const aiFeedback = generateAIFeedback(body.category, body.stage || "idea")

    return NextResponse.json({
      success: true,
      idea: newIdea,
      aiScore,
      aiFeedback,
    })
  } catch (err) {
    console.error("Submit error:", err)
    return NextResponse.json({ error: "Failed to submit idea" }, { status: 500 })
  }
}
