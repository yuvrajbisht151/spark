"use client"

import { useState, useCallback } from "react"
import { Zap, Flame, Check, ChevronRight, ChevronLeft, Sparkles, ArrowUp, Upload, FileText, File, X, Award, Globe, Lock, Users, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import Link from "next/link"

type Category = "Education" | "Health" | "FinTech" | "Business" | "Sustainability" | "Technology"
type Stage = "idea" | "prototype" | "mvp" | "funding"
type PatentStatus = "filed" | "granted" | "pending" | "not_filed"
type Visibility = "public" | "private" | "community"

interface UploadedFile {
  id: string
  name: string
  size: string
  type: "pdf" | "doc" | "ppt"
  progress: number
}

interface FormData {
  title: string
  category: Category | ""
  tagline: string
  description: string
  problem: string
  audience: string
  stage: Stage | ""
  hasPatent: boolean
  patentNumber: string
  patentStatus: PatentStatus | ""
  visibility: Visibility
  allowedCommunity: string
}

const initialFormData: FormData = {
  title: "", category: "", tagline: "", description: "",
  problem: "", audience: "", stage: "", hasPatent: false,
  patentNumber: "", patentStatus: "",
  visibility: "public",
  allowedCommunity: "",
}

const categoryColors: Record<string, string> = {
  Education: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Health: "bg-green-500/20 text-green-400 border-green-500/30",
  FinTech: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Business: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Sustainability: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Technology: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
}

const stageLabels: Record<Stage, string> = {
  idea: "Just an idea", prototype: "Prototype ready",
  mvp: "MVP built", funding: "Looking for funding",
}

const patentStatusLabels: Record<PatentStatus, string> = {
  filed: "Filed", granted: "Granted", pending: "Pending", not_filed: "Not Filed",
}

const fileTypeIcons: Record<string, string> = {
  pdf: "bg-red-500/20 text-red-400",
  doc: "bg-blue-500/20 text-blue-400",
  ppt: "bg-orange-500/20 text-orange-400",
}

const communities = [
  "Graphic Era Hill University",
  "IIT Delhi", "IIT Bombay", "IIM Bangalore",
  "NIT Trichy", "BITS Pilani", "Delhi University",
  "VIT Vellore", "Amity University",
]

function VisibilityCard({ type, selected, onClick }: { type: Visibility; selected: boolean; onClick: () => void }) {
  const config = {
    public: {
      Icon: Globe, label: "Public",
      desc: "Visible to everyone on SPARK",
      sub: "Anyone can view, upvote and comment",
      border: "border-[#3B82F6]/60 bg-[#3B82F6]/10",
      iconBg: "bg-[#3B82F6]/20", iconColor: "text-[#3B82F6]",
      note: "⚠ Higher visibility, some theft risk", noteColor: "text-amber-400",
    },
    private: {
      Icon: Lock, label: "Private",
      desc: "Only visible to you",
      sub: "Hidden from everyone else on SPARK",
      border: "border-red-500/60 bg-red-500/10",
      iconBg: "bg-red-500/20", iconColor: "text-red-400",
      note: "✓ Maximum protection from idea theft", noteColor: "text-emerald-400",
    },
    community: {
      Icon: Users, label: "Community",
      desc: "Visible to selected group only",
      sub: "Share with a trusted university or team",
      border: "border-[#7C3AED]/60 bg-[#7C3AED]/10",
      iconBg: "bg-[#7C3AED]/20", iconColor: "text-[#7C3AED]",
      note: "✓ Trusted feedback with protection", noteColor: "text-emerald-400",
    },
  }
  const c = config[type]
  return (
    <button
      onClick={onClick}
      className={`relative w-full rounded-xl border-2 p-4 text-left transition-all hover:scale-[1.01] ${selected ? c.border : "border-[#262626] bg-[#0a0a0a] hover:border-[#3a3a3a]"}`}
    >
      {selected && (
        <div className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-white">
          <Check className="h-3 w-3 text-black" />
        </div>
      )}
      <div className="flex items-start gap-3">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${selected ? c.iconBg : "bg-[#1a1a1a]"}`}>
          <c.Icon className={`h-5 w-5 ${selected ? c.iconColor : "text-[#71717a]"}`} />
        </div>
        <div className="flex-1">
          <p className={`font-semibold mb-1 ${selected ? "text-white" : "text-[#a1a1aa]"}`}>{c.label}</p>
          <p className={`text-sm ${selected ? "text-white" : "text-[#71717a]"}`}>{c.desc}</p>
          <p className={`text-xs mt-1 ${selected ? "text-[#a1a1aa]" : "text-[#4a4a4a]"}`}>{c.sub}</p>
          {selected && <p className={`text-xs mt-2 font-medium ${c.noteColor}`}>{c.note}</p>}
        </div>
      </div>
    </button>
  )
}

export default function SubmitPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [confirmations, setConfirmations] = useState({ original: false, guidelines: false, terms: false })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [aiScore, setAiScore] = useState<number | null>(null)
  const [aiFeedback, setAiFeedback] = useState<string[]>([])
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [customCommunity, setCustomCommunity] = useState("")

  const updateForm = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const canProceedStep1 = formData.title && formData.category && formData.tagline
  const canProceedStep2 = formData.description && formData.problem && formData.audience && formData.stage
  const canProceedStep3 = formData.visibility === "community"
    ? formData.allowedCommunity !== "" || customCommunity !== ""
    : true
  const canSubmit = confirmations.original && confirmations.guidelines && confirmations.terms

  const handleSubmit = async () => {
    setIsLoading(true)
    setIsSubmitted(true)

    const finalCommunity = customCommunity || formData.allowedCommunity

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          allowedCommunity: finalCommunity,
          documents: uploadedFiles.map((f) => f.name),
        }),
      })
      const data = await res.json()
      setTimeout(() => {
        setAiScore(data.aiScore || 7.5)
        setAiFeedback(data.aiFeedback || [
          "Strong problem-solution fit with clear value proposition",
          "Target audience is well-defined and sizeable",
          "Consider adding competitive analysis for investor pitch",
        ])
        setIsLoading(false)
      }, 2000)
    } catch {
      setTimeout(() => {
        setAiScore(7.5)
        setAiFeedback([
          "Strong problem-solution fit with clear value proposition",
          "Target audience is well-defined and sizeable",
          "Consider adding competitive analysis for investor pitch",
        ])
        setIsLoading(false)
      }, 2000)
    }
  }

  const handleDragOver = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(true) }, [])
  const handleDragLeave = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(false) }, [])
  const handleDrop = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); handleFiles(Array.from(e.dataTransfer.files)) }, [])
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files) handleFiles(Array.from(e.target.files)) }

  const handleFiles = (files: File[]) => {
    if (uploadedFiles.length >= 3) return
    const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation"]
    const validFiles = files.filter((f) => allowedTypes.includes(f.type) && f.size <= 10 * 1024 * 1024).slice(0, 3 - uploadedFiles.length)
    validFiles.forEach((file) => {
      const fileType = file.name.endsWith(".pdf") ? "pdf" : file.name.endsWith(".ppt") || file.name.endsWith(".pptx") ? "ppt" : "doc"
      const newFile: UploadedFile = { id: Math.random().toString(36).substr(2, 9), name: file.name, size: formatFileSize(file.size), type: fileType, progress: 0 }
      setUploadedFiles((prev) => [...prev, newFile])
      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 30
        if (progress >= 100) { progress = 100; clearInterval(interval) }
        setUploadedFiles((prev) => prev.map((f) => (f.id === newFile.id ? { ...f, progress } : f)))
      }, 200)
    })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  const removeFile = (id: string) => setUploadedFiles((prev) => prev.filter((f) => f.id !== id))

  const resetForm = () => {
    setIsSubmitted(false); setAiScore(null); setAiFeedback([])
    setFormData(initialFormData); setCurrentStep(1)
    setConfirmations({ original: false, guidelines: false, terms: false })
    setUploadedFiles([]); setCustomCommunity("")
  }

  const steps = [
    { number: 1, label: "Basic Info" },
    { number: 2, label: "Details" },
    { number: 3, label: "Visibility" },
    { number: 4, label: "Documents" },
    { number: 5, label: "Review" },
  ]

  const visibilityIcon = { public: Globe, private: Lock, community: Users }
  const visibilityColor = { public: "text-[#3B82F6]", private: "text-red-400", community: "text-[#7C3AED]" }
  const visibilityBg = { public: "bg-[#3B82F6]/10 border-[#3B82F6]/30", private: "bg-red-500/10 border-red-500/30", community: "bg-[#7C3AED]/10 border-[#7C3AED]/30" }

  // SUCCESS SCREEN
  if (isSubmitted) {
    const VIcon = visibilityIcon[formData.visibility]
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-4 py-12">
        <div className="w-full max-w-lg text-center">
          {isLoading || !aiScore ? (
            <div className="space-y-6">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#3B82F6]">
                <Sparkles className="h-10 w-10 animate-pulse text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Submitting your idea...</h2>
              <p className="text-[#a1a1aa]">AI is analyzing your idea</p>
              <div className="flex justify-center gap-1">
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#7C3AED] [animation-delay:-0.3s]"></span>
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#7C3AED] [animation-delay:-0.15s]"></span>
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#7C3AED]"></span>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#3B82F6]">
                <Check className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="mb-2 text-2xl font-bold text-white">Idea Submitted!</h2>
                <p className="text-[#a1a1aa]">Your idea is now live on SPARK</p>
              </div>

              {/* Visibility result */}
              <div className={`flex items-center gap-3 rounded-xl border p-4 ${visibilityBg[formData.visibility]}`}>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white/5`}>
                  <VIcon className={`h-5 w-5 ${visibilityColor[formData.visibility]}`} />
                </div>
                <div className="text-left">
                  <p className={`text-sm font-medium ${visibilityColor[formData.visibility]}`}>
                    {formData.visibility === "public" && "Visible to everyone on SPARK"}
                    {formData.visibility === "private" && "Private — only visible to you"}
                    {formData.visibility === "community" && `Shared with: ${customCommunity || formData.allowedCommunity}`}
                  </p>
                  <p className="text-xs text-[#71717a]">
                    {formData.visibility === "public" && "Your idea is publicly discoverable"}
                    {formData.visibility === "private" && "Your idea is protected from idea theft"}
                    {formData.visibility === "community" && "Only your selected community can see this"}
                  </p>
                </div>
              </div>

              {/* AI Score */}
              <div className="rounded-2xl border border-[#262626] bg-[#111111] p-5">
                <span className="text-sm text-[#a1a1aa]">AI Viability Score</span>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold text-white">{aiScore}</span>
                  <span className="text-lg text-[#71717a]">/10</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[#1a1a1a]">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]" style={{ width: `${(aiScore / 10) * 100}%` }} />
                </div>
              </div>

              {formData.hasPatent && formData.patentStatus && (
                <div className="flex justify-center">
                  <Badge className="border-0 bg-[#F59E0B]/20 text-[#F59E0B] px-4 py-2">
                    <Award className="mr-2 h-4 w-4" />
                    Patent {patentStatusLabels[formData.patentStatus as PatentStatus]}
                  </Badge>
                </div>
              )}

              <div className="space-y-3 text-left">
                {aiFeedback.map((feedback, index) => (
                  <div key={index} className="flex gap-3 rounded-xl border border-[#262626] bg-[#111111] p-4">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/20">
                      <Check className="h-4 w-4 text-[#7C3AED]" />
                    </div>
                    <p className="text-sm text-[#a1a1aa]">{feedback}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <Link href="/ideas" className="flex-1">
                  <Button variant="outline" className="w-full border-[#262626] bg-transparent text-white hover:bg-[#1a1a1a]">
                    View All Ideas
                  </Button>
                </Link>
                <Button onClick={resetForm} className="flex-1 bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white hover:opacity-90 border-0">
                  Submit Another
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="sticky top-0 z-50 border-b border-[#262626] bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#3B82F6]">
              <Flame className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">SPARK</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/ideas" className="text-sm font-medium text-[#a1a1aa] hover:text-white transition-colors">Explore</Link>
            <Link href="/submit" className="text-sm font-medium text-white">Submit Idea</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#7C3AED]/10 px-4 py-2">
            <Zap className="h-5 w-5 text-[#7C3AED]" />
            <span className="text-sm font-medium text-[#7C3AED]">Launch Your Vision</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">
            Submit Your{" "}
            <span className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] bg-clip-text text-transparent">Idea</span>
          </h1>
          <p className="text-lg text-[#a1a1aa]">Turn your innovative concept into a funded startup</p>
        </div>

        {/* Step Indicator */}
        <div className="mb-10 flex items-center justify-center gap-1 md:gap-2">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="flex items-center gap-1 md:gap-2">
                <div className={`flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full text-xs md:text-sm font-medium transition-all ${currentStep >= step.number ? "bg-gradient-to-br from-[#7C3AED] to-[#3B82F6] text-white" : "bg-[#1a1a1a] text-[#71717a]"}`}>
                  {currentStep > step.number ? <Check className="h-4 w-4" /> : step.number}
                </div>
                <span className={`hidden text-xs md:text-sm font-medium lg:block ${currentStep >= step.number ? "text-white" : "text-[#71717a]"}`}>{step.label}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`mx-1 md:mx-3 h-0.5 w-4 md:w-8 ${currentStep > step.number ? "bg-[#7C3AED]" : "bg-[#262626]"}`} />
              )}
            </div>
          ))}
        </div>

        <Card className="border-[#262626] bg-[#111111]">

          {/* STEP 1 */}
          {currentStep === 1 && (
            <>
              <CardHeader><CardTitle className="text-white">Basic Information</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-white">Idea Title</Label>
                  <Input placeholder="e.g., AI Study Buddy" value={formData.title} onChange={(e) => updateForm("title", e.target.value)} className="h-12 border-[#262626] bg-[#1a1a1a] text-white placeholder:text-[#71717a] focus:border-[#7C3AED]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Category</Label>
                  <Select value={formData.category} onValueChange={(v) => updateForm("category", v)}>
                    <SelectTrigger className="h-12 border-[#262626] bg-[#1a1a1a] text-white focus:border-[#7C3AED]"><SelectValue placeholder="Select a category" /></SelectTrigger>
                    <SelectContent className="border-[#262626] bg-[#1a1a1a]">
                      {["Education","Health","FinTech","Business","Sustainability","Technology"].map((c) => (
                        <SelectItem key={c} value={c} className="text-white hover:bg-[#262626]">{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-white">One Line Pitch</Label>
                  <Input placeholder="Describe your idea in one sentence" value={formData.tagline} onChange={(e) => updateForm("tagline", e.target.value)} className="h-12 border-[#262626] bg-[#1a1a1a] text-white placeholder:text-[#71717a] focus:border-[#7C3AED]" />
                </div>
              </CardContent>
            </>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <>
              <CardHeader><CardTitle className="text-white">Idea Details</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-white">Full Description</Label>
                  <Textarea placeholder="Describe your idea in detail..." value={formData.description} onChange={(e) => updateForm("description", e.target.value)} className="min-h-[120px] border-[#262626] bg-[#1a1a1a] text-white placeholder:text-[#71717a] focus:border-[#7C3AED]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Problem It Solves</Label>
                  <Textarea placeholder="What problem does your idea solve?" value={formData.problem} onChange={(e) => updateForm("problem", e.target.value)} className="min-h-[100px] border-[#262626] bg-[#1a1a1a] text-white placeholder:text-[#71717a] focus:border-[#7C3AED]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Target Audience</Label>
                  <Input placeholder="e.g., College students aged 18-25" value={formData.audience} onChange={(e) => updateForm("audience", e.target.value)} className="h-12 border-[#262626] bg-[#1a1a1a] text-white placeholder:text-[#71717a] focus:border-[#7C3AED]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Current Stage</Label>
                  <Select value={formData.stage} onValueChange={(v) => updateForm("stage", v)}>
                    <SelectTrigger className="h-12 border-[#262626] bg-[#1a1a1a] text-white focus:border-[#7C3AED]"><SelectValue placeholder="Select your current stage" /></SelectTrigger>
                    <SelectContent className="border-[#262626] bg-[#1a1a1a]">
                      <SelectItem value="idea" className="text-white hover:bg-[#262626]">Just an idea</SelectItem>
                      <SelectItem value="prototype" className="text-white hover:bg-[#262626]">Prototype ready</SelectItem>
                      <SelectItem value="mvp" className="text-white hover:bg-[#262626]">MVP built</SelectItem>
                      <SelectItem value="funding" className="text-white hover:bg-[#262626]">Looking for funding</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </>
          )}

          {/* STEP 3 — VISIBILITY */}
          {currentStep === 3 && (
            <>
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Eye className="h-5 w-5 text-[#7C3AED]" />
                  Idea Visibility
                </CardTitle>
                <p className="text-sm text-[#a1a1aa]">Control who can see your idea to protect against idea theft.</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <VisibilityCard type="public" selected={formData.visibility === "public"} onClick={() => updateForm("visibility", "public")} />
                <VisibilityCard type="private" selected={formData.visibility === "private"} onClick={() => updateForm("visibility", "private")} />
                <VisibilityCard type="community" selected={formData.visibility === "community"} onClick={() => updateForm("visibility", "community")} />

                {formData.visibility === "community" && (
                  <div className="rounded-xl border border-[#7C3AED]/30 bg-[#7C3AED]/5 p-4 space-y-4">
                    <p className="text-sm font-medium text-white flex items-center gap-2">
                      <Users className="h-4 w-4 text-[#7C3AED]" />
                      Select your community
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {communities.map((community) => (
                        <button
                          key={community}
                          onClick={() => { updateForm("allowedCommunity", community); setCustomCommunity("") }}
                          className={`rounded-lg border px-3 py-2 text-left text-xs transition-all ${
                            formData.allowedCommunity === community
                              ? "border-[#7C3AED] bg-[#7C3AED]/20 text-white"
                              : "border-[#262626] bg-[#0a0a0a] text-[#71717a] hover:border-[#7C3AED]/50 hover:text-white"
                          }`}
                        >
                          {formData.allowedCommunity === community && <Check className="inline h-3 w-3 mr-1" />}
                          {community}
                        </button>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-[#a1a1aa]">Or enter custom community name</Label>
                      <Input
                        placeholder="e.g., My Startup Team, Research Lab B4"
                        value={customCommunity}
                        onChange={(e) => { setCustomCommunity(e.target.value); if (e.target.value) updateForm("allowedCommunity", "") }}
                        className="h-10 border-[#262626] bg-[#0a0a0a] text-white placeholder:text-[#71717a] focus:border-[#7C3AED]"
                      />
                    </div>
                    {(formData.allowedCommunity || customCommunity) && (
                      <div className="flex items-center gap-2 rounded-lg bg-[#7C3AED]/10 p-3">
                        <Check className="h-4 w-4 text-[#7C3AED]" />
                        <p className="text-xs text-[#7C3AED]">
                          Only <strong>{customCommunity || formData.allowedCommunity}</strong> members will see this idea
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </>
          )}

          {/* STEP 4 — Documents */}
          {currentStep === 4 && (
            <>
              <CardHeader>
                <CardTitle className="text-white">Supporting Documents</CardTitle>
                <p className="text-sm text-[#a1a1aa]">Upload patents, research papers, or proof of concept (Optional)</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div
                  onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
                  className={`relative rounded-xl border-2 border-dashed p-8 text-center transition-all ${isDragging ? "border-[#7C3AED] bg-[#7C3AED]/10" : "border-[#7C3AED]/50 bg-[#1a1a1a] hover:border-[#7C3AED]"} ${uploadedFiles.length >= 3 ? "opacity-50 pointer-events-none" : ""}`}
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#7C3AED]/20">
                      <Upload className="h-8 w-8 text-[#7C3AED]" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Drag & drop your files here</p>
                      <p className="mt-1 text-sm text-[#a1a1aa]">or{" "}
                        <label className="cursor-pointer text-[#7C3AED] hover:underline">
                          Browse Files
                          <input type="file" className="hidden" multiple accept=".pdf,.doc,.docx,.ppt,.pptx" onChange={handleFileSelect} disabled={uploadedFiles.length >= 3} />
                        </label>
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                      {["PDF","DOC","DOCX","PPT"].map((f) => <Badge key={f} variant="outline" className="border-[#262626] text-[#71717a]">{f}</Badge>)}
                    </div>
                    <p className="text-xs text-[#71717a]">Max 10MB per file | Max 3 files</p>
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-3">
                    {uploadedFiles.map((file) => (
                      <div key={file.id} className="flex items-center gap-4 rounded-xl border border-[#262626] bg-[#0a0a0a] p-4">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${fileTypeIcons[file.type]}`}>
                          {file.type === "pdf" ? <FileText className="h-5 w-5" /> : <File className="h-5 w-5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm font-medium text-white">{file.name}</p>
                          <p className="text-xs text-[#71717a]">{file.size}</p>
                          {file.progress < 100 && (
                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#262626]">
                              <div className="h-full rounded-full bg-[#7C3AED]" style={{ width: `${file.progress}%` }} />
                            </div>
                          )}
                        </div>
                        <button onClick={() => removeFile(file.id)} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#71717a] hover:bg-[#262626] hover:text-white">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-white flex items-center gap-2">
                        <Award className="h-4 w-4 text-[#F59E0B]" />Patent Upload
                      </h4>
                      <p className="text-sm text-[#a1a1aa]">Do you have a patent for this idea?</p>
                    </div>
                    <Switch checked={formData.hasPatent} onCheckedChange={(c) => updateForm("hasPatent", c)} className="data-[state=checked]:bg-[#7C3AED]" />
                  </div>
                  {formData.hasPatent && (
                    <div className="mt-6 space-y-4 border-t border-[#262626] pt-6">
                      <div className="space-y-2">
                        <Label className="text-white">Patent Number (Optional)</Label>
                        <Input placeholder="e.g., US12345678" value={formData.patentNumber} onChange={(e) => updateForm("patentNumber", e.target.value)} className="h-12 border-[#262626] bg-[#1a1a1a] text-white placeholder:text-[#71717a] focus:border-[#7C3AED]" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Patent Status</Label>
                        <Select value={formData.patentStatus} onValueChange={(v) => updateForm("patentStatus", v)}>
                          <SelectTrigger className="h-12 border-[#262626] bg-[#1a1a1a] text-white focus:border-[#7C3AED]"><SelectValue placeholder="Select patent status" /></SelectTrigger>
                          <SelectContent className="border-[#262626] bg-[#1a1a1a]">
                            <SelectItem value="filed" className="text-white hover:bg-[#262626]">Filed</SelectItem>
                            <SelectItem value="granted" className="text-white hover:bg-[#262626]">Granted</SelectItem>
                            <SelectItem value="pending" className="text-white hover:bg-[#262626]">Pending</SelectItem>
                            <SelectItem value="not_filed" className="text-white hover:bg-[#262626]">Not Filed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </>
          )}

          {/* STEP 5 — Review */}
          {currentStep === 5 && (
            <>
              <CardHeader><CardTitle className="text-white">Review & Submit</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-xl border border-[#262626] bg-[#0a0a0a] p-5">
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-white">{formData.title || "Your Idea Title"}</h3>
                        {formData.hasPatent && formData.patentStatus && (
                          <Badge className="border-0 bg-[#F59E0B]/20 text-[#F59E0B] text-xs">
                            <Award className="mr-1 h-3 w-3" />
                            Patent {patentStatusLabels[formData.patentStatus as PatentStatus]}
                          </Badge>
                        )}
                      </div>
                    </div>
                    {formData.category && <Badge variant="outline" className={categoryColors[formData.category]}>{formData.category}</Badge>}
                  </div>
                  <p className="mb-2 text-sm font-medium text-[#7C3AED]">{formData.tagline || "Your one-line pitch"}</p>
                  <p className="mb-4 text-sm text-[#a1a1aa]">{formData.description || "Your description..."}</p>

                  {/* Visibility badge */}
                  <div className="mb-3">
                    {formData.visibility === "public" && (
                      <Badge className="border-0 bg-[#3B82F6]/20 text-[#3B82F6]"><Globe className="mr-1 h-3 w-3" />Public</Badge>
                    )}
                    {formData.visibility === "private" && (
                      <Badge className="border-0 bg-red-500/20 text-red-400"><Lock className="mr-1 h-3 w-3" />Private</Badge>
                    )}
                    {formData.visibility === "community" && (
                      <Badge className="border-0 bg-[#7C3AED]/20 text-[#7C3AED]">
                        <Users className="mr-1 h-3 w-3" />{customCommunity || formData.allowedCommunity}
                      </Badge>
                    )}
                  </div>

                  {uploadedFiles.length > 0 && (
                    <div className="mb-3 flex flex-wrap gap-2">
                      {uploadedFiles.map((file) => (
                        <Badge key={file.id} variant="outline" className="border-[#262626] text-[#a1a1aa]">
                          <FileText className="mr-1 h-3 w-3" />{file.name}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center justify-between border-t border-[#262626] pt-4">
                    <div className="flex items-center gap-2 text-[#71717a]">
                      <ArrowUp className="h-4 w-4" /><span className="text-sm">0</span>
                    </div>
                    {formData.stage && <Badge variant="outline" className="border-[#262626] text-[#a1a1aa]">{stageLabels[formData.stage as Stage]}</Badge>}
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { key: "original", label: "I confirm this is my original idea and I have the rights to submit it" },
                    { key: "guidelines", label: "I have read and agree to follow the SPARK community guidelines" },
                    { key: "terms", label: "I agree to the terms of service and privacy policy" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-start gap-3">
                      <Checkbox
                        id={item.key}
                        checked={confirmations[item.key as keyof typeof confirmations]}
                        onCheckedChange={(c) => setConfirmations((prev) => ({ ...prev, [item.key]: c as boolean }))}
                        className="mt-0.5 border-[#262626] data-[state=checked]:bg-[#7C3AED] data-[state=checked]:border-[#7C3AED]"
                      />
                      <Label htmlFor={item.key} className="text-sm text-[#a1a1aa] cursor-pointer">{item.label}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between border-t border-[#262626] p-6">
            {currentStep > 1 ? (
              <Button variant="outline" onClick={() => setCurrentStep((p) => p - 1)} className="border-[#262626] bg-transparent text-white hover:bg-[#1a1a1a]">
                <ChevronLeft className="mr-2 h-4 w-4" />Back
              </Button>
            ) : <div />}

            {currentStep < 5 ? (
              <div className="flex gap-3">
                {currentStep === 4 && (
                  <Button variant="outline" onClick={() => setCurrentStep(5)} className="border-[#262626] bg-transparent text-[#a1a1aa] hover:text-white hover:bg-[#1a1a1a]">
                    Skip
                  </Button>
                )}
                <Button
                  onClick={() => setCurrentStep((p) => p + 1)}
                  disabled={
                    (currentStep === 1 && !canProceedStep1) ||
                    (currentStep === 2 && !canProceedStep2) ||
                    (currentStep === 3 && !canProceedStep3)
                  }
                  className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white hover:opacity-90 disabled:opacity-50 border-0"
                >
                  Next<ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button onClick={handleSubmit} disabled={!canSubmit} className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white hover:opacity-90 disabled:opacity-50 border-0">
                <Zap className="mr-2 h-4 w-4" />Launch My Idea
              </Button>
            )}
          </div>
        </Card>
      </main>
    </div>
  )
}
