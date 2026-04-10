"use client"

import Link from "next/link"
import { Flame, ArrowRight, Lightbulb, Users, Trophy, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  { label: "Ideas Submitted", value: "2,500+", icon: Lightbulb },
  { label: "Active Students", value: "10,000+", icon: Users },
  { label: "Funded Startups", value: "150+", icon: Trophy },
]

export default function HomePage() {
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
            <Link href="/ideas" className="text-sm font-medium text-[#a1a1aa] hover:text-white transition-colors">
              Explore Ideas
            </Link>
            <Link href="/submit" className="text-sm font-medium text-[#a1a1aa] hover:text-white transition-colors">
              Submit Idea
            </Link>
            <Button size="sm" className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] hover:opacity-90 text-white border-0">
              Sign In
            </Button>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32">
          {/* Background Effects */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#7C3AED]/20 blur-[120px]" />
            <div className="absolute right-0 top-1/2 h-[400px] w-[600px] -translate-y-1/2 rounded-full bg-[#3B82F6]/15 blur-[100px]" />
          </div>

          <div className="mx-auto max-w-7xl px-4 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#111111]/80 px-4 py-2">
              <Zap className="h-4 w-4 text-[#F59E0B]" />
              <span className="text-sm text-[#a1a1aa]">Join 10,000+ student innovators</span>
            </div>

            <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl">
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#3B82F6] to-[#7C3AED] bg-clip-text text-transparent">
                SPARK
              </span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-xl text-[#a1a1aa] md:text-2xl">
              From idea to funded startup
            </p>

            <p className="mx-auto mb-10 max-w-xl text-[#71717a]">
              Submit your innovative ideas, get validated by industry experts, and receive funding to build your startup.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/submit">
                <Button size="lg" className="h-12 px-8 bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white hover:opacity-90 border-0">
                  <Zap className="mr-2 h-5 w-5" />
                  Submit Your Idea
                </Button>
              </Link>
              <Link href="/ideas">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 border-[#262626] bg-transparent text-white hover:bg-[#1a1a1a]"
                >
                  Explore Ideas
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-[#262626] bg-[#111111]/50 py-12">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-8 md:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED]/20 to-[#3B82F6]/20">
                    <stat.icon className="h-7 w-7 text-[#7C3AED]" />
                  </div>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-[#a1a1aa]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="mb-12 text-center text-3xl font-bold text-white">
              How{" "}
              <span className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] bg-clip-text text-transparent">
                SPARK
              </span>{" "}
              Works
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-[#262626] bg-[#111111] transition-all hover:border-[#7C3AED]/50">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#3B82F6]/20">
                    <span className="text-xl font-bold text-[#3B82F6]">1</span>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">Submit Your Idea</h3>
                  <p className="text-[#a1a1aa]">
                    Share your innovative concept with our community. Our AI analyzes your idea and provides instant feedback.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-[#262626] bg-[#111111] transition-all hover:border-[#7C3AED]/50">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C3AED]/20">
                    <span className="text-xl font-bold text-[#7C3AED]">2</span>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">Get Validated</h3>
                  <p className="text-[#a1a1aa]">
                    Top ideas are reviewed by industry mentors and experts who provide guidance and validation.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-[#262626] bg-[#111111] transition-all hover:border-[#F59E0B]/50">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F59E0B]/20">
                    <span className="text-xl font-bold text-[#F59E0B]">3</span>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">Get Funded</h3>
                  <p className="text-[#a1a1aa]">
                    Validated ideas receive seed funding and mentorship to turn your concept into a real startup.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-[#262626] py-20">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">Ready to ignite your idea?</h2>
            <p className="mb-8 text-[#a1a1aa]">
              Join thousands of student entrepreneurs who are turning their ideas into funded startups.
            </p>
            <Link href="/submit">
              <Button size="lg" className="h-12 px-8 bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white hover:opacity-90 border-0">
                <Zap className="mr-2 h-5 w-5" />
                Get Started
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#262626] bg-[#0a0a0a] py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-[#7C3AED] to-[#3B82F6]">
                <Flame className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold text-white">SPARK</span>
            </div>
            <p className="text-sm text-[#71717a]">
              Empowering student entrepreneurs to turn ideas into reality
            </p>
            <div className="flex gap-6">
              <Link href="/ideas" className="text-sm text-[#a1a1aa] hover:text-white transition-colors">
                Explore
              </Link>
              <Link href="/submit" className="text-sm text-[#a1a1aa] hover:text-white transition-colors">
                Submit
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
