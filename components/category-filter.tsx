"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const CATEGORIES = [
  "All",
  "Technology",
  "Sustainability",
  "Education",
  "Health",
  "Community",
  "Business",
]

interface CategoryFilterProps {
  selected: string
  onSelect: (category: string) => void
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((category) => (
        <Button
          key={category}
          variant="ghost"
          size="sm"
          onClick={() => onSelect(category)}
          className={cn(
            "rounded-full border border-transparent px-4 transition-all",
            selected === category
              ? "border-accent/50 bg-accent/20 text-accent hover:bg-accent/30"
              : "bg-secondary/50 hover:bg-secondary"
          )}
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
