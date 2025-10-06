"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    image: "/modern-school-campus-students.png",
    title: "Excellence in Education",
    subtitle: "Empowering minds, shaping futures",
  },
  {
    image: "/students-in-science-laboratory.jpg",
    title: "Innovation & Discovery",
    subtitle: "Where curiosity meets knowledge",
  },
  {
    image: "/school-sports-facilities-and-activities.jpg",
    title: "Holistic Development",
    subtitle: "Building character, nurturing talent",
  },
  {
    image: "/modern-school-library.png",
    title: "Academic Excellence",
    subtitle: "Preparing leaders of tomorrow",
  },
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="h-full w-full object-cover" />
            {/* Blue Overlay */}
            <div className="absolute inset-0 bg-primary/70" />
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center justify-center">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl mb-6 animate-fade-in-up">
                {slide.title}
              </h1>
              <p className="text-pretty text-xl leading-relaxed text-white/90 md:text-2xl lg:text-3xl mb-8 animate-fade-in-up animation-delay-200">
                {slide.subtitle}
              </p>
              <div className="flex flex-col gap-4 sm:flex-row justify-center animate-fade-in-up animation-delay-400">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                  Explore Our Programs
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 bg-transparent"
                >
                  Schedule a Visit
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentSlide ? "w-12 bg-white" : "w-3 bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
