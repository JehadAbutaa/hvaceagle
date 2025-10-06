import { Button } from "@/components/ui/button"
import Link from "next/link"

const projects = [
  {
    title: "Residential AC Installation",
    category: "Residential",
    image: "/modern-home-air-conditioning-installation.jpg",
  },
  {
    title: "Commercial HVAC System",
    category: "Commercial",
    image: "/commercial-building-hvac-system.jpg",
  },
  {
    title: "Heating System Upgrade",
    category: "Residential",
    image: "/modern-heating-system-installation.jpg",
  },
]

export function ProjectsPreview() {
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Recent Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Take a look at some of our recent HVAC installations and repairs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Link key={index} href="/projects" className="group relative overflow-hidden rounded-xl aspect-[4/3] block">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="text-sm text-accent mb-2">{project.category}</div>
                <h3 className="text-xl font-semibold">{project.title}</h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline">
            <Link href="/projects">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
