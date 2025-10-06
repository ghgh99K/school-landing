import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, FileText, Users, CheckCircle } from "lucide-react"

export function AdmissionsSection() {
  const steps = [
    {
      icon: FileText,
      title: "Submit Application",
      description: "Complete our online application form with required documents",
    },
    {
      icon: Calendar,
      title: "Schedule Visit",
      description: "Tour our campus and meet with our admissions team",
    },
    {
      icon: Users,
      title: "Assessment",
      description: "Student assessment and parent interview",
    },
    {
      icon: CheckCircle,
      title: "Enrollment",
      description: "Receive decision and complete enrollment process",
    },
  ]

  return (
    <section id="admissions" className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Admissions Process
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Join our community of learners. Our admissions process is designed to be straightforward and welcoming.
          </p>
        </div>

        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Card key={index} className="border-border/50 bg-card">
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="h-6 w-6" />
                </div>
                <div className="text-sm font-medium text-accent">Step {index + 1}</div>
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mx-auto max-w-3xl rounded-2xl bg-card p-8 shadow-lg md:p-12">
          <div className="mb-6 text-center">
            <h3 className="mb-2 text-2xl font-bold text-foreground">Ready to Apply?</h3>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Applications for the 2025-2026 academic year are now open. Limited spaces available.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Start Application
            </Button>
            <Button size="lg" variant="outline">
              Download Brochure
            </Button>
          </div>
          <div className="mt-8 grid gap-4 border-t border-border pt-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-1 text-sm font-medium text-muted-foreground">Application Deadline</div>
              <div className="font-semibold text-foreground">March 31, 2025</div>
            </div>
            <div className="text-center">
              <div className="mb-1 text-sm font-medium text-muted-foreground">Tuition Range</div>
              <div className="font-semibold text-foreground">$12,000 - $18,000</div>
            </div>
            <div className="text-center">
              <div className="mb-1 text-sm font-medium text-muted-foreground">Financial Aid</div>
              <div className="font-semibold text-foreground">Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
