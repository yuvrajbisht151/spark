import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const ideasPath = path.join(process.cwd(), "data", "ideas.json")
const commentsPath = path.join(process.cwd(), "data", "comments.json")

function readIdeas() {
  const raw = fs.readFileSync(ideasPath, "utf-8")
  return JSON.parse(raw)
}

function readComments() {
  const raw = fs.readFileSync(commentsPath, "utf-8")
  return JSON.parse(raw)
}

function writeIdeas(data: object) {
  fs.writeFileSync(ideasPath, JSON.stringify(data, null, 2))
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const community = searchParams.get("community") || ""

    const { ideas } = readIdeas()
    const { comments, expertComments } = readComments()

    // Filter by visibility
    const visibleIdeas = ideas.filter((idea: {
      visibility?: string
      allowedCommunity?: string
    }) => {
      const vis = idea.visibility || "public"
      if (vis === "public") return true
      if (vis === "private") return false
      if (vis === "community") {
        if (!community) return false
        return idea.allowedCommunity?.toLowerCase() === community.toLowerCase()
      }
      return true
    })

    const ideasWithComments = visibleIdeas.map((idea: { id: string }) => ({
      ...idea,
      comments: comments.filter((c: { ideaId: string }) => c.ideaId === idea.id),
      expertComments: expertComments.filter((e: { ideaId: string }) => e.ideaId === idea.id),
    }))

    return NextResponse.json({ ideas: ideasWithComments })
  } catch {
    return NextResponse.json({ error: "Failed to read ideas" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { ideas } = readIdeas()

    const newIdea = {
      id: Date.now().toString(),
      title: body.title,
      description: body.description,
      category: body.category,
      studentName: body.studentName || "Anonymous",
      upvotes: 0,
      stage: "new",
      discussionCount: 0,
      hasUpvoted: false,
      createdAt: new Date().toISOString().split("T")[0],
      visibility: body.visibility || "public",
      allowedCommunity: body.allowedCommunity || "",
      tagline: body.tagline || "",
      problem: body.problem || "",
      audience: body.audience || "",
      ideaStage: body.stage || "",
      hasPatent: body.hasPatent || false,
      patentNumber: body.patentNumber || "",
      patentStatus: body.patentStatus || "",
      documents: body.documents || [],
    }

    ideas.push(newIdea)
    writeIdeas({ ideas })

    return NextResponse.json({ success: true, idea: newIdea })
  } catch {
    return NextResponse.json({ error: "Failed to save idea" }, { status: 500 })
  }
}
