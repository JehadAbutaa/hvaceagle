import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Snowflake, Flame, Settings, Wind, Droplets, Shield } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Snowflake,
    title: "AC Installation",
    description:
      "Professional air conditioning installation for residential and commercial properties with energy-efficient systems.",
    number: "01",
  },
  {
    icon: Flame,
    title: "Heating Services",
    description: "Expert heating system installation, repair, and maintenance to keep you warm all winter long.",
    number: "02",
  },
  {
    icon: Settings,
    title: "HVAC Repair",
    description: "24/7 emergency repair services for all HVAC systems. Fast response times and reliable solutions.",
    number: "03",
  },
  {
    icon: Wind,
    title: "Ductwork",
    description: "Professional duct installation, repair, and cleaning to improve air flow and system efficiency.",
    number: "04",
  },
  {
    icon: Droplets,
    title: "Maintenance Plans",
    description: "Preventive maintenance programs to extend system life and prevent costly breakdowns.",
    number: "05",
  },
  {
    icon: Shield,
    title: "Air Quality",
    description: "Indoor air quality solutions including purifiers, humidifiers, and ventilation systems.",
    number: "06",
  },
]

export function ServicesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Our HVAC Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Comprehensive heating, ventilation, and air conditioning solutions for your home or business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border"
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 text-primary group-hover:bg-accent group-hover:text-accent-foreground flex items-center justify-center transition-colors">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <span className="text-5xl font-bold text-muted/20 group-hover:text-accent/20 transition-colors">
                    {service.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <Button variant="link" className="p-0 h-auto text-primary group-hover:text-accent" asChild>
                  <Link href="/services">Learn More →</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
