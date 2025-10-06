import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Award, Globe } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: BookOpen,
      title: "Academic Excellence",
      description: "Rigorous curriculum designed to challenge and inspire students to reach their full potential.",
    },
    {
      icon: Users,
      title: "Expert Faculty",
      description: "Dedicated educators with advanced degrees and passion for teaching and mentoring.",
    },
    {
      icon: Award,
      title: "Holistic Development",
      description: "Comprehensive programs focusing on academics, arts, athletics, and character building.",
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "International partnerships and exchange programs preparing students for a connected world.",
    },
  ]

  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Why Choose Our School
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            We provide a nurturing environment where students thrive academically, socially, and personally, preparing
            them for lifelong success.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 transition-all hover:border-primary/50 hover:shadow-lg">
              <CardContent className="flex flex-col items-start gap-4 p-6">
                <div className="rounded-lg bg-primary/10 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
