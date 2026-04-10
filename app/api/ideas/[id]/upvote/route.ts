import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const ideasPath = path.join(process.cwd(), "data", "ideas.json")

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const raw = fs.readFileSync(ideasPath, "utf-8")
    const data = JSON.parse(raw)

    data.ideas = data.ideas.map((idea: { id: string; upvotes: number; hasUpvoted: boolean }) => {
      if (idea.id === params.id) {
        return {
          ...idea,
          upvotes: idea.hasUpvoted ? idea.upvotes - 1 : idea.upvotes + 1,
          hasUpvoted: !idea.hasUpvoted,
        }
      }
      return idea
    })

    fs.writeFileSync(ideasPath, JSON.stringify(data, null, 2))

    const updated = data.ideas.find((i: { id: string }) => i.id === params.id)
    return NextResponse.json({ success: true, upvotes: updated.upvotes, hasUpvoted: updated.hasUpvoted })
  } catch {
    return NextResponse.json({ error: "Failed to upvote" }, { status: 500 })
  }
}
