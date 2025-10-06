import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function ProgramsSection() {
  const programs = [
    {
      title: "Primary Education",
      grades: "Grades 1-5",
      description:
        "Building strong foundations in literacy, numeracy, and critical thinking through engaging, hands-on learning experiences.",
      image: "/elementary-classroom.png",
      color: "from-primary/10 to-primary/5",
    },
    {
      title: "Middle School",
      grades: "Grades 6-8",
      description:
        "Developing independent learners through challenging academics, exploratory courses, and leadership opportunities.",
      image: "/middle-school-students-learning.jpg",
      color: "from-accent/10 to-accent/5",
    },
    {
      title: "High School",
      grades: "Grades 9-12",
      description:
        "Preparing for university and beyond with advanced coursework, college counseling, and career exploration programs.",
      image: "/high-school-science-lab.png",
      color: "from-primary/10 to-primary/5",
    },
  ]

  return (
    <section id="programs" className="bg-muted/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Our Programs
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Comprehensive educational programs tailored to each developmental stage, ensuring every student receives the
            support they need to excel.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <Card key={index} className="overflow-hidden border-border/50 transition-all hover:shadow-xl">
              <div className={`h-48 bg-gradient-to-br ${program.color}`}>
                <img
                  src={program.image || "/placeholder.svg"}
                  alt={program.title}
                  className="h-full w-full object-cover mix-blend-overlay"
                />
              </div>
              <CardHeader>
                <div className="mb-2 text-sm font-medium text-accent">{program.grades}</div>
                <CardTitle className="text-2xl">{program.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-pretty leading-relaxed text-muted-foreground">{program.description}</p>
                <Button variant="outline" className="w-full bg-transparent">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
