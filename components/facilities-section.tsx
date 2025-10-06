export function FacilitiesSection() {
  const facilities = [
    {
      title: "Modern Classrooms",
      description: "Smart boards and technology-integrated learning spaces",
      image: "/modern-tech-classroom.png",
    },
    {
      title: "Science Laboratories",
      description: "State-of-the-art labs for physics, chemistry, and biology",
      image: "/school-science-laboratory.png",
    },
    {
      title: "Sports Complex",
      description: "Indoor and outdoor facilities for various sports",
      image: "/school-sports-facilities.png",
    },
    {
      title: "Library & Media Center",
      description: "Extensive collection and digital resources",
      image: "/modern-school-library.png",
    },
    {
      title: "Arts Studios",
      description: "Dedicated spaces for music, drama, and visual arts",
      image: "/school-art-studio.png",
    },
    {
      title: "Innovation Lab",
      description: "Maker space with 3D printers and robotics equipment",
      image: "/school-innovation-lab-with-robotics.jpg",
    },
  ]

  return (
    <section id="facilities" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            World-Class Facilities
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Our campus features modern facilities designed to support diverse learning experiences and extracurricular
            activities.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-card transition-all hover:shadow-xl"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={facility.image || "/placeholder.svg"}
                  alt={facility.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold text-foreground">{facility.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
