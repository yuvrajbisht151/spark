"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface SparkIdeaCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  votes: number;
  hasVoted: boolean;
  onVote: (id: string) => void;
}

const categoryStyles: Record<string, string> = {
  edtech: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  healthtech: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  fintech: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  other: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

const categoryLabels: Record<string, string> = {
  edtech: "EdTech",
  healthtech: "HealthTech",
  fintech: "FinTech",
  other: "Other",
};

export function SparkIdeaCard({
  id,
  title,
  description,
  category,
  votes,
  hasVoted,
  onVote,
}: SparkIdeaCardProps) {
  return (
    <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
      {/* Gradient border effect on hover */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
        <div className="flex flex-col gap-2">
          <Badge
            variant="outline"
            className={cn("w-fit text-xs", categoryStyles[category])}
          >
            {categoryLabels[category]}
          </Badge>
          <h3 className="line-clamp-2 text-lg font-semibold text-foreground">
            {title}
          </h3>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onVote(id)}
          className={cn(
            "flex h-auto flex-col gap-0.5 px-3 py-2 transition-all",
            hasVoted
              ? "border-primary bg-primary/10 text-primary hover:bg-primary/20"
              : "border-border/50 hover:border-primary/50 hover:bg-primary/10"
          )}
        >
          <ArrowUp
            className={cn(
              "h-4 w-4 transition-transform",
              hasVoted && "text-primary"
            )}
          />
          <span className="text-sm font-semibold">{votes}</span>
        </Button>
      </CardHeader>

      <CardContent>
        <p className="line-clamp-3 text-sm text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
