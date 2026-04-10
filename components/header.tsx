"use client"

import { LightbulbIcon, SparklesIcon } from "lucide-react"
import { SubmitIdeaDialog } from "@/components/submit-idea-dialog"

interface HeaderProps {
  onSubmitIdea: (idea: {
    title: string
    description: string
    author: string
    category: string
  }) => void
}

export function Header({ onSubmitIdea }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-accent/20">
            <LightbulbIcon className="size-5 text-accent" />
          </div>
          <span className="text-xl font-bold tracking-tight">IdeaHub</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
            <SparklesIcon className="size-4 text-accent" />
            <span>Student Innovation Platform</span>
          </div>
          <SubmitIdeaDialog onSubmit={onSubmitIdea} />
        </div>
      </div>
    </header>
  )
}
