"use client"

import { useState, useEffect } from "react"
import { Flame, TrendingUp, CheckCircle, Trophy, ArrowUp, MessageSquare, ChevronRight, ChevronDown, Send, Heart, ShieldCheck, Lock, Users, DollarSign, Target, Award, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"

type IdeaStage = "new" | "validated" | "funded"
type Category = "All" | "Education" | "Health" | "FinTech" | "Business" | "Sustainability" | "Technology"

interface Comment {
  id: string
  userName: string
  initials: string
  text: string
  timestamp: string
  likes: number
  hasLiked?: boolean
}

interface ExpertComment {
  id: string
  expertName: string
  initials: string
  designation: string
  feedback: string
  timestamp: string
}

interface Idea {
  id: string
  title: string
  description: string
  category: Category
  studentName: string
  upvotes: number
  stage: IdeaStage
  hasUpvoted?: boolean
  mentorName?: string
  fundingAmount?: string
  investorName?: string
  isTrending?: boolean
  discussionCount?: number
  comments?: Comment[]
  expertComments?: ExpertComment[]
  fundingStats?: {
    received: number
    goal: number
    mau: number
    mauTrend: "up" | "down"
    revenue: string
    teamSize: number
    milestonesCompleted: number
    totalMilestones: number
    timeline: { stage: string; date: string; completed: boolean }[]
    latestUpdate: { text: string; date: string }
    growthData: { month: string; value: number }[]
  }
}

const categories: Category[] = ["All", "Education", "Health", "FinTech", "Business", "Sustainability", "Technology"]

const categoryColors: Record<string, string> = {
  Education: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Health: "bg-green-500/20 text-green-400 border-green-500/30",
  FinTech: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Business: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Sustainability: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Technology: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
}

export default function IdeasPage() {
  const [activeTab, setActiveTab] = useState<IdeaStage>("new")
  const [selectedCategory, setSelectedCategory] = useState<Category>("All")
  const [ideas, setIdeas] = useState<Idea[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedIdea, setExpandedIdea] = useState<string | null>(null)
  const [showAllComments, setShowAllComments] = useState<Record<string, boolean>>({})
  const [newComment, setNewComment] = useState<Record<string, string>>({})
  const [submittingComment, setSubmittingComment] = useState<Record<string, boolean>>({})

  // Fetch ideas from API on load
  useEffect(() => {
    fetchIdeas()
  }, [])

  const fetchIdeas = async () => {
    try {
      const res = await fetch("/api/ideas")
      const data = await res.json()
      setIdeas(data.ideas)
    } catch (err) {
      console.error("Failed to fetch ideas", err)
    } finally {
      setLoading(false)
    }
  }

  const filteredIdeas = ideas.filter((idea) => {
    const stageMatch = idea.stage === activeTab
    const categoryMatch = selectedCategory === "All" || idea.category === selectedCategory
    return stageMatch && categoryMatch
  })

  const trendingIdeas = ideas.filter((i) => i.upvotes > 200).slice(0, 3)

  // Upvote — calls API
  const handleUpvote = async (id: string) => {
    // Optimistic update
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === id
          ? { ...idea, upvotes: idea.hasUpvoted ? idea.upvotes - 1 : idea.upvotes + 1, hasUpvoted: !idea.hasUpvoted }
          : idea
      )
    )
    try {
      await fetch(`/api/ideas/${id}/upvote`, { method: "PATCH" })
    } catch {
      // Revert on failure
      fetchIdeas()
    }
  }

  // Post comment — calls API
  const handlePostComment = async (ideaId: string) => {
    const text = newComment[ideaId]?.trim()
    if (!text) return

    setSubmittingComment((prev) => ({ ...prev, [ideaId]: true }))

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ideaId, text, userName: "You" }),
      })
      const data = await res.json()

      if (data.success) {
        setIdeas((prev) =>
          prev.map((idea) =>
            idea.id === ideaId
              ? {
                  ...idea,
                  comments: [...(idea.comments || []), data.comment],
                  discussionCount: (idea.discussionCount || 0) + 1,
                }
              : idea
          )
        )
        setNewComment((prev) => ({ ...prev, [ideaId]: "" }))
      }
    } catch (err) {
      console.error("Failed to post comment", err)
    } finally {
      setSubmittingComment((prev) => ({ ...prev, [ideaId]: false }))
    }
  }

  const handleCommentLike = (ideaId: string, commentId: string) => {
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId
          ? {
              ...idea,
              comments: idea.comments?.map((c) =>
                c.id === commentId ? { ...c, likes: c.hasLiked ? c.likes - 1 : c.likes + 1, hasLiked: !c.hasLiked } : c
              ),
            }
          : idea
      )
    )
  }

  const toggleExpand = (id: string) => {
    setExpandedIdea(expandedIdea === id ? null : id)
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-1">
            <span className="h-3 w-3 animate-bounce rounded-full bg-[#7C3AED] [animation-delay:-0.3s]"></span>
            <span className="h-3 w-3 animate-bounce rounded-full bg-[#7C3AED] [animation-delay:-0.15s]"></span>
            <span className="h-3 w-3 animate-bounce rounded-full bg-[#7C3AED]"></span>
          </div>
          <p className="text-[#a1a1aa]">Loading ideas...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#262626] bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#3B82F6]">
              <Flame className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">SPARK</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/ideas" className="text-sm font-medium text-white">Explore</Link>
            <Link href="/submit" className="text-sm font-medium text-[#a1a1aa] hover:text-white transition-colors">Submit Idea</Link>
            <Button size="sm" className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] hover:opacity-90 text-white border-0">
              Sign In
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Trending Section */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            <h2 className="text-lg font-semibold text-white">Trending Ideas</h2>
            <Badge variant="outline" className="border-orange-500/30 bg-orange-500/10 text-orange-400">Hot</Badge>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {trendingIdeas.map((idea) => (
              <div
                key={idea.id}
                className="flex min-w-[300px] items-center gap-4 rounded-xl border border-[#262626] bg-gradient-to-r from-[#111111] to-[#1a1a1a] p-4 transition-all hover:border-orange-500/50"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-500/20">
                  <Flame className="h-6 w-6 text-orange-500" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-medium text-white">{idea.title}</h3>
                  <p className="truncate text-sm text-[#a1a1aa]">{idea.description}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1 text-orange-400">
                    <ArrowUp className="h-4 w-4" />
                    <span className="text-sm font-medium">{idea.upvotes}</span>
                  </div>
                  <Badge variant="outline" className="border-green-500/30 bg-green-500/10 text-green-400 text-xs">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    Gaining
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tabs */}
        <div className="mb-6 flex flex-wrap gap-3">
          <Button
            variant={activeTab === "new" ? "default" : "outline"}
            onClick={() => setActiveTab("new")}
            className={activeTab === "new" ? "bg-[#3B82F6] text-white hover:bg-[#3B82F6]/90 border-0" : "border-[#262626] bg-transparent text-[#a1a1aa] hover:bg-[#1a1a1a] hover:text-white"}
          >
            New Ideas
          </Button>
          <Button
            variant={activeTab === "validated" ? "default" : "outline"}
            onClick={() => setActiveTab("validated")}
            className={activeTab === "validated" ? "bg-[#7C3AED] text-white hover:bg-[#7C3AED]/90 border-0" : "border-[#262626] bg-transparent text-[#a1a1aa] hover:bg-[#1a1a1a] hover:text-white"}
          >
            <CheckCircle className="mr-2 h-4 w-4" />
            Validated
          </Button>
          <Button
            variant={activeTab === "funded" ? "default" : "outline"}
            onClick={() => setActiveTab("funded")}
            className={activeTab === "funded" ? "bg-[#F59E0B] text-black hover:bg-[#F59E0B]/90 border-0" : "border-[#262626] bg-transparent text-[#a1a1aa] hover:bg-[#1a1a1a] hover:text-white"}
          >
            <Trophy className="mr-2 h-4 w-4" />
            Funded
          </Button>
        </div>

        {/* Category Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                selectedCategory === category ? "bg-white text-black" : "bg-[#1a1a1a] text-[#a1a1aa] hover:bg-[#262626] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Ideas Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredIdeas.map((idea) => (
            <Card
              key={idea.id}
              className={`group border-[#262626] bg-[#111111] transition-all hover:border-[#3a3a3a] hover:shadow-xl hover:shadow-purple-500/5 ${expandedIdea === idea.id ? "md:col-span-2 lg:col-span-3" : ""}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    {idea.stage === "validated" && (
                      <Badge className="mb-2 border-0 bg-green-500/20 text-green-400">
                        <CheckCircle className="mr-1 h-3 w-3" />Expert Validated
                      </Badge>
                    )}
                    {idea.stage === "funded" && (
                      <Badge className="mb-2 border-0 bg-[#F59E0B]/20 text-[#F59E0B]">
                        <Trophy className="mr-1 h-3 w-3" />Funded
                      </Badge>
                    )}
                    <h3 className="text-lg font-semibold text-white group-hover:text-[#7C3AED] transition-colors">{idea.title}</h3>
                  </div>
                  <Badge variant="outline" className={`shrink-0 ${categoryColors[idea.category]}`}>{idea.category}</Badge>
                </div>
              </CardHeader>

              <CardContent className="pb-3">
                <p className="mb-3 line-clamp-2 text-sm text-[#a1a1aa]">{idea.description}</p>
                <p className="text-sm text-[#71717a]">by {idea.studentName}</p>
                {idea.mentorName && <p className="mt-1 text-xs text-[#7C3AED]">Validated by {idea.mentorName}</p>}
                {idea.fundingAmount && (
                  <div className="mt-2 flex items-center gap-2">
                    <Badge className="border-0 bg-[#F59E0B]/20 text-[#F59E0B]">₹{idea.fundingAmount} seed</Badge>
                    <span className="text-xs text-[#71717a]">from {idea.investorName}</span>
                  </div>
                )}
              </CardContent>

              <CardFooter className="flex items-center justify-between border-t border-[#262626] pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleUpvote(idea.id)}
                  className={`gap-2 ${idea.hasUpvoted ? "text-[#7C3AED] hover:text-[#7C3AED]" : "text-[#a1a1aa] hover:text-white"}`}
                >
                  <ArrowUp className={`h-4 w-4 ${idea.hasUpvoted ? "fill-current" : ""}`} />
                  {idea.upvotes}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleExpand(idea.id)}
                  className="text-[#a1a1aa] hover:text-white gap-1"
                >
                  <MessageSquare className="h-4 w-4" />
                  {idea.discussionCount} discussions
                  {expandedIdea === idea.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </Button>
              </CardFooter>

              {/* Expanded Content */}
              {expandedIdea === idea.id && (
                <div className="border-t border-[#262626] p-6">
                  {/* Discussion */}
                  <div className="border-l-2 border-[#7C3AED]/30 pl-6">
                    <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
                      <MessageSquare className="h-4 w-4 text-[#7C3AED]" />
                      Public Discussion
                    </h4>
                    <div className="mb-6 flex gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#3B82F6] text-xs font-medium text-white">
                        YU
                      </div>
                      <div className="flex flex-1 gap-2">
                        <Input
                          placeholder="Share your thoughts on this idea..."
                          value={newComment[idea.id] || ""}
                          onChange={(e) => setNewComment({ ...newComment, [idea.id]: e.target.value })}
                          onKeyDown={(e) => e.key === "Enter" && handlePostComment(idea.id)}
                          className="h-9 border-[#262626] bg-[#1a1a1a] text-white placeholder:text-[#71717a] focus:border-[#7C3AED]"
                        />
                        <Button
                          size="sm"
                          onClick={() => handlePostComment(idea.id)}
                          disabled={submittingComment[idea.id]}
                          className="h-9 bg-[#7C3AED] hover:bg-[#7C3AED]/90 text-white border-0"
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {(showAllComments[idea.id] ? idea.comments : idea.comments?.slice(0, 3))?.map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#262626] text-xs font-medium text-white">
                            {comment.initials}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-white">{comment.userName}</span>
                              <span className="text-xs text-[#71717a]">{comment.timestamp}</span>
                            </div>
                            <p className="mt-1 text-sm text-[#a1a1aa]">{comment.text}</p>
                            <button
                              onClick={() => handleCommentLike(idea.id, comment.id)}
                              className={`mt-2 flex items-center gap-1 text-xs ${comment.hasLiked ? "text-pink-500" : "text-[#71717a] hover:text-pink-500"}`}
                            >
                              <Heart className={`h-3 w-3 ${comment.hasLiked ? "fill-current" : ""}`} />
                              {comment.likes}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {idea.comments && idea.comments.length > 3 && !showAllComments[idea.id] && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowAllComments({ ...showAllComments, [idea.id]: true })}
                        className="mt-4 text-[#7C3AED] hover:text-[#7C3AED]/80"
                      >
                        View all {idea.comments.length} discussions
                      </Button>
                    )}
                  </div>

                  {/* Expert Opinion */}
                  {(idea.stage === "validated" || idea.stage === "funded") && idea.expertComments && (
                    <div className="mt-8 rounded-xl border border-[#F59E0B]/30 bg-gradient-to-b from-[#1a1500] to-[#111111] p-6">
                      <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
                        <ShieldCheck className="h-4 w-4 text-[#F59E0B]" />
                        Expert Opinion
                        <Badge className="border-0 bg-[#F59E0B]/20 text-[#F59E0B] text-xs">Verified Panel</Badge>
                      </h4>
                      <div className="space-y-4">
                        {idea.expertComments.map((expert) => (
                          <div key={expert.id} className="rounded-lg border border-[#F59E0B]/20 bg-[#1a1500] p-4">
                            <div className="mb-3 flex items-start gap-3">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-xs font-bold text-black">
                                {expert.initials}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-white">{expert.expertName}</span>
                                  <Badge className="border-0 bg-[#F59E0B] text-black text-xs px-1.5 py-0">Expert</Badge>
                                  <CheckCircle className="h-3.5 w-3.5 text-[#F59E0B]" />
                                </div>
                                <p className="text-xs text-[#F59E0B]/70">{expert.designation}</p>
                              </div>
                              <span className="ml-auto text-xs text-[#71717a]">{expert.timestamp}</span>
                            </div>
                            <p className="text-sm text-[#d4d4d8] leading-relaxed">{expert.feedback}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center gap-2 text-xs text-[#71717a]">
                        <Lock className="h-3 w-3" />
                        Only verified experts can post here
                      </div>
                    </div>
                  )}

                  {/* Performance Stats */}
                  {idea.stage === "funded" && idea.fundingStats && (
                    <div className="mt-8 space-y-6">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                        <TrendingUp className="h-4 w-4 text-[#F59E0B]" />
                        Performance Dashboard
                      </h4>
                      <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-sm text-[#a1a1aa]">Funding Progress</span>
                          <span className="text-sm font-medium text-[#F59E0B]">
                            ₹{idea.fundingStats.received.toLocaleString()} of ₹{idea.fundingStats.goal.toLocaleString()}
                          </span>
                        </div>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-[#262626]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706]"
                            style={{ width: `${(idea.fundingStats.received / idea.fundingStats.goal) * 100}%` }}
                          />
                        </div>
                        <p className="mt-2 text-xs text-[#71717a]">
                          {Math.round((idea.fundingStats.received / idea.fundingStats.goal) * 100)}% funded
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4">
                          <div className="flex items-center gap-2 text-[#71717a]">
                            <Users className="h-4 w-4" />
                            <span className="text-xs">Monthly Active Users</span>
                          </div>
                          <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-white">{idea.fundingStats.mau.toLocaleString()}</span>
                            <span className={`flex items-center text-xs ${idea.fundingStats.mauTrend === "up" ? "text-green-400" : "text-red-400"}`}>
                              {idea.fundingStats.mauTrend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                              12%
                            </span>
                          </div>
                        </div>
                        <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4">
                          <div className="flex items-center gap-2 text-[#71717a]">
                            <DollarSign className="h-4 w-4" />
                            <span className="text-xs">Revenue Generated</span>
                          </div>
                          <div className="mt-2">
                            <span className="text-2xl font-bold text-white">₹{idea.fundingStats.revenue}</span>
                          </div>
                        </div>
                        <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4">
                          <div className="flex items-center gap-2 text-[#71717a]">
                            <Users className="h-4 w-4" />
                            <span className="text-xs">Team Size</span>
                          </div>
                          <div className="mt-2">
                            <span className="text-2xl font-bold text-white">{idea.fundingStats.teamSize}</span>
                          </div>
                        </div>
                        <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4">
                          <div className="flex items-center gap-2 text-[#71717a]">
                            <Target className="h-4 w-4" />
                            <span className="text-xs">Milestones</span>
                          </div>
                          <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-white">{idea.fundingStats.milestonesCompleted}/{idea.fundingStats.totalMilestones}</span>
                          </div>
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#262626]">
                            <div
                              className="h-full rounded-full bg-[#7C3AED]"
                              style={{ width: `${(idea.fundingStats.milestonesCompleted / idea.fundingStats.totalMilestones) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4">
                        <h5 className="mb-4 text-sm font-medium text-white">User Growth (6 months)</h5>
                        <div className="h-48">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={idea.fundingStats.growthData}>
                              <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                              <YAxis stroke="#71717a" fontSize={12} />
                              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #262626", borderRadius: "8px", color: "#fff" }} />
                              <Line type="monotone" dataKey="value" stroke="#7C3AED" strokeWidth={2} dot={{ fill: "#7C3AED", strokeWidth: 0 }} />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4">
                        <h5 className="mb-4 text-sm font-medium text-white">Journey Timeline</h5>
                        <div className="flex items-center justify-between">
                          {idea.fundingStats.timeline.map((stage, index) => (
                            <div key={index} className="flex flex-col items-center">
                              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${stage.completed ? "bg-green-500" : "bg-[#262626]"}`}>
                                {stage.completed ? <CheckCircle className="h-4 w-4 text-white" /> : <span className="text-xs text-[#71717a]">{index + 1}</span>}
                              </div>
                              <span className="mt-2 text-xs text-center text-white">{stage.stage}</span>
                              <span className="text-xs text-[#71717a]">{stage.date}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="text-sm font-medium text-white flex items-center gap-2">
                            <Award className="h-4 w-4 text-[#7C3AED]" />
                            Latest Update
                          </h5>
                          <span className="text-xs text-[#71717a]">{idea.fundingStats.latestUpdate.date}</span>
                        </div>
                        <p className="text-sm text-[#a1a1aa]">{idea.fundingStats.latestUpdate.text}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>

        {filteredIdeas.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1a1a1a]">
              <Flame className="h-8 w-8 text-[#71717a]" />
            </div>
            <h3 className="mb-2 text-lg font-medium text-white">No ideas found</h3>
            <p className="text-[#a1a1aa]">Try selecting a different category or stage</p>
          </div>
        )}
      </main>
    </div>
  )
}
