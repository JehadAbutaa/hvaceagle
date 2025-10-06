import { Building2, Home, CheckCircle2, Calendar, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const categories = [
  { id: "all", label: "All Projects" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
]

const projects = [
  {
    id: 1,
    title: "Modern Home HVAC Upgrade",
    category: "residential",
    location: "Summit, NJ",
    date: "March 2024",
    description:
      "Complete HVAC system replacement with high-efficiency heat pump and smart thermostat integration for a 3,500 sq ft home.",
    image: "/Proj1HVAC.png",
    results: ["40% energy savings", "Improved air quality", "Smart home integration", "Quiet operation"],
    testimonial: {
      text: "The team was professional, efficient, and the new system has cut our energy bills significantly!",
      author: "Sarah M.",
    },
  },
  {
    id: 2,
    title: "Office Building Climate Control",
    category: "commercial",
    location: "Newark, NJ",
    date: "February 2024",
    description:
      "Multi-zone commercial HVAC installation for a 15,000 sq ft office building with advanced building automation.",
    image: "/Proj2HVAC.png",
    results: ["Zone-based control", "Reduced operating costs", "Improved employee comfort", "Remote monitoring"],
    testimonial: {
      text: "Our employees are more comfortable and productive. The investment paid for itself in energy savings.",
      author: "David L., Facility Manager",
    },
  },
  {
    id: 3,
    title: "Historic Home Restoration",
    category: "residential",
    location: "Montclair, NJ",
    date: "January 2024",
    description:
      "Sensitive HVAC installation in a 1920s historic home, preserving architectural integrity while adding modern comfort.",
    image: "/Proj3HVAC.png",
    results: ["Preserved aesthetics", "Modern efficiency", "Custom ductwork", "Humidity control"],
    testimonial: {
      text: "They respected our home's character while giving us the comfort of modern HVAC. Truly impressive work!",
      author: "Michael & Jennifer R.",
    },
  },
  {
    id: 4,
    title: "Restaurant Kitchen Ventilation",
    category: "commercial",
    location: "Jersey City, NJ",
    date: "December 2023",
    description:
      "Commercial kitchen ventilation system with make-up air units and grease exhaust for a busy restaurant.",
    image: "/Proj4HVAC.png",
    results: ["Code compliant", "Improved air quality", "Fire safety", "Energy efficient"],
    testimonial: {
      text: "The kitchen stays comfortable even during peak hours. Excellent work from start to finish.",
      author: "Tony P., Restaurant Owner",
    },
  },
  {
    id: 5,
    title: "Luxury Condo HVAC",
    category: "residential",
    location: "Hoboken, NJ",
    date: "November 2023",
    description:
      "High-end ductless mini-split system installation for a luxury waterfront condominium with individual room control.",
    image: "/Proj5HVAC.png",
    results: ["Whisper-quiet operation", "Individual zone control", "Sleek design", "Energy Star rated"],
    testimonial: {
      text: "The ductless system is perfect for our condo. Quiet, efficient, and looks great!",
      author: "Amanda K.",
    },
  },
  {
    id: 6,
    title: "Retail Store Climate System",
    category: "commercial",
    location: "West Orange, NJ",
    date: "October 2023",
    description:
      "Complete HVAC overhaul for a 8,000 sq ft retail space with focus on customer comfort and energy efficiency.",
    image: "/Proj6HVAC.png",
    results: ["Consistent temperature", "Lower utility bills", "Improved shopping experience", "Minimal downtime"],
    testimonial: {
      text: "Our customers notice the difference. The store is always comfortable now, and our bills are lower.",
      author: "Lisa T., Store Manager",
    },
  },
]

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Our Projects</h1>
            <p className="text-xl text-primary-foreground/90 text-pretty leading-relaxed">
              Explore our portfolio of successful HVAC installations and transformations
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">20+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Emergency Service</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="border-border overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full  object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    {project.category === "residential" ? (
                      <Home className="w-4 h-4 text-accent" />
                    ) : (
                      <Building2 className="w-4 h-4 text-accent" />
                    )}
                    <span className="text-xs font-medium text-accent uppercase tracking-wide">{project.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {project.date}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <div className="space-y-2 mb-4">
                    {project.results.slice(0, 3).map((result, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        {result}
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border pt-4">
                    <p className="text-sm italic text-muted-foreground mb-2">"{project.testimonial.text}"</p>
                    <p className="text-xs font-medium text-foreground">— {project.testimonial.author}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Ready to Start Your Project?</h2>
            <p className="text-xl text-primary-foreground/90 mb-8 text-pretty leading-relaxed">
              Let's discuss how we can transform your space with expert HVAC solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/contact">Get Free Estimate</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <a href="tel:973-609-7911">Call 973-609-7911</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
