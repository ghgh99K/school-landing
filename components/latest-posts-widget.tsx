"use client"

import { useState } from "react"
import { ChevronRight, Calendar, X, Newspaper } from "lucide-react"
import { Button } from "@/components/ui/button"

const latestPosts = [
  {
    title: "New Academic Year Registration Open",
    date: "March 15, 2024",
    excerpt: "Registration for the 2024-2025 academic year is now open. Secure your spot today!",
  },
  {
    title: "Science Fair Winners Announced",
    date: "March 10, 2024",
    excerpt: "Congratulations to all participants in our annual science fair. View the winners here.",
  },
  {
    title: "Spring Sports Season Begins",
    date: "March 5, 2024",
    excerpt: "Join us as we kick off the spring sports season with exciting competitions ahead.",
  },
  {
    title: "Parent-Teacher Conference Schedule",
    date: "February 28, 2024",
    excerpt: "Schedule your parent-teacher conference for next month. Slots filling up fast!",
  },
]

export function LatestPostsWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Sliding Panel */}
      <div
        className={`fixed left-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="bg-primary text-white p-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Latest News</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 rounded-full p-2 transition-colors"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Posts List */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              {latestPosts.map((post, index) => (
                <article
                  key={index}
                  className="border-b border-gray-200 pb-6 last:border-b-0 hover:bg-gray-50 p-4 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4 mt-0.5" />
                    <time>{post.date}</time>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 leading-relaxed">{post.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">{post.excerpt}</p>
                  <Button variant="link" className="p-0 h-auto text-primary">
                    Read more
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </article>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200">
            <Button className="w-full" size="lg">
              View All News
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed left-6 bottom-6 z-50 bg-primary text-white rounded-full w-14 h-14 shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="View latest posts"
      >
        <Newspaper className="h-6 w-6" />
      </button>

      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsOpen(false)} aria-hidden="true" />}
    </>
  )
}
