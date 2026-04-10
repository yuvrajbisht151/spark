import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const commentsPath = path.join(process.cwd(), "data", "comments.json")
const ideasPath = path.join(process.cwd(), "data", "ideas.json")

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const raw = fs.readFileSync(commentsPath, "utf-8")
    const data = JSON.parse(raw)

    const newComment = {
      id: "c" + Date.now().toString(),
      ideaId: body.ideaId,
      userName: body.userName || "Anonymous Student",
      initials: body.userName
        ? body.userName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
        : "AS",
      text: body.text,
      timestamp: "Just now",
      likes: 0,
      hasLiked: false,
      role: "student",
    }

    data.comments.push(newComment)
    fs.writeFileSync(commentsPath, JSON.stringify(data, null, 2))

    // Update discussion count on the idea
    const ideasRaw = fs.readFileSync(ideasPath, "utf-8")
    const ideasData = JSON.parse(ideasRaw)
    ideasData.ideas = ideasData.ideas.map((idea: { id: string; discussionCount: number }) => {
      if (idea.id === body.ideaId) {
        return { ...idea, discussionCount: (idea.discussionCount || 0) + 1 }
      }
      return idea
    })
    fs.writeFileSync(ideasPath, JSON.stringify(ideasData, null, 2))

    return NextResponse.json({ success: true, comment: newComment })
  } catch {
    return NextResponse.json({ error: "Failed to post comment" }, { status: 500 })
  }
}
