"use client"

import { useState } from "react"
import { ArrowUpIcon, MessageCircleIcon, UserIcon } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export interface Idea {
  id: string
  title: string
  description: string
  author: string
  category: string
  votes: number
  comments: number
  createdAt: string
}

interface IdeaCardProps {
  idea: Idea
  onVote: (id: string) => void
  hasVoted: boolean
}

export function IdeaCard({ idea, onVote, hasVoted }: IdeaCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const handleVote = () => {
    setIsAnimating(true)
    onVote(idea.id)
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-lg leading-tight text-balance">
            {idea.title}
          </CardTitle>
          <Badge 
            variant="secondary" 
            className="shrink-0 bg-secondary/80 text-xs"
          >
            {idea.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {idea.description}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t border-border/50 pt-4">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <UserIcon className="size-3.5" />
            <span>{idea.author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MessageCircleIcon className="size-3.5" />
            <span>{idea.comments}</span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleVote}
          className={cn(
            "flex items-center gap-1.5 transition-all",
            hasVoted 
              ? "bg-accent/20 text-accent hover:bg-accent/30" 
              : "hover:bg-secondary"
          )}
        >
          <ArrowUpIcon 
            className={cn(
              "size-4 transition-transform",
              isAnimating && "animate-bounce",
              hasVoted && "text-accent"
            )} 
          />
          <span className={cn("font-semibold", hasVoted && "text-accent")}>
            {idea.votes}
          </span>
        </Button>
      </CardFooter>
    </Card>
  )
}
