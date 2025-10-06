import { Flame, Settings, Wind, Shield, Wrench, Thermometer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const services = [
  {
    id: "installation",
    icon: Wrench,
    title: "HVAC Installation",
    description:
      "Professional installation of new heating and cooling systems for residential and commercial properties.",
    features: [
      "Energy-efficient system selection",
      "Proper sizing and load calculations",
      "Expert installation by certified technicians",
      "Warranty registration and support",
    ],
    image: "/hvac-installation-technician-working.jpg",
  },
  {
    id: "repair",
    icon: Settings,
    title: "Repair Services",
    description: "24/7 emergency repair services for all makes and models of HVAC systems.",
    features: ["Fast response times", "Accurate diagnostics", "Quality replacement parts", "Upfront pricing"],
    image: "/hvac-repair-technician-fixing-air-conditioner.jpg",
  },
  {
    id: "maintenance",
    icon: Thermometer,
    title: "Maintenance Plans",
    description: "Preventive maintenance programs to keep your system running efficiently year-round.",
    features: ["Seasonal tune-ups", "Priority service scheduling", "Extended equipment life", "Lower energy bills"],
    image: "/hvac-maintenance-inspection.jpg",
  },
  {
    id: "ductwork",
    icon: Wind,
    title: "Ductwork Services",
    description: "Professional duct installation, repair, sealing, and cleaning services.",
    features: [
      "Duct design and installation",
      "Leak detection and sealing",
      "Duct cleaning and sanitization",
      "Improved air flow efficiency",
    ],
    image: "/hvac-ductwork-installation.jpg",
  },
  {
    id: "air-quality",
    icon: Shield,
    title: "Indoor Air Quality",
    description: "Comprehensive solutions to improve the air quality in your home or business.",
    features: [
      "Air purification systems",
      "Humidifiers and dehumidifiers",
      "UV light installation",
      "Ventilation improvements",
    ],
    image: "/IndoorImgHVAC.png",
  },
  {
    id: "commercial",
    icon: Flame,
    title: "Commercial HVAC",
    description: "Specialized commercial heating and cooling solutions for businesses of all sizes.",
    features: [
      "Commercial system design",
      "Rooftop unit installation",
      "Building automation",
      "Preventive maintenance contracts",
    ],
    image: "/commercial-hvac-rooftop-units.jpg",
  },
]

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Our HVAC Services</h1>
            <p className="text-xl text-primary-foreground/90 text-pretty leading-relaxed">
              Comprehensive heating, ventilation, and air conditioning solutions for residential and commercial
              properties
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary mb-6">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href="/contact">Request Service</Link>
                  </Button>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <Card className="border-border">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Need Help Choosing the Right Service?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Our expert team is here to help you find the perfect HVAC solution for your needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/contact">Get Free Consultation</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="tel:973-609-7911">Call 973-609-7911</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
