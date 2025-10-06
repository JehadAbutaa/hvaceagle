import { Award, Users, Target, Shield, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We believe in honest, transparent service with upfront pricing and no hidden fees.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for perfection in every installation, repair, and customer interaction.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Your comfort and satisfaction are our top priorities in everything we do.",
  },
  {
    icon: Target,
    title: "Reliability",
    description: "We show up on time, complete jobs efficiently, and stand behind our work.",
  },
]

const certifications = [
  "EPA Certified Technicians",
  "NATE Certified Professionals",
  "Licensed & Insured",
  "BBB Accredited Business",
  "Energy Star Partner",
  "Manufacturer Certified",
]

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">About HVAC Eagle</h1>
            <p className="text-xl text-primary-foreground/90 text-pretty leading-relaxed">
              Over 20 years of trusted HVAC service in the community
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded over two decades ago, American Eagle Air Conditioning & Heating (HVAC Eagle) has been serving
                  residential and commercial customers with dedication and expertise.
                </p>
                <p>
                  What started as a small family business has grown into one of the region's most trusted HVAC service
                  providers. Our success is built on a simple philosophy: treat every customer like family and every job
                  like it's our own home.
                </p>
                <p>
                  Today, we're proud to have served over 5,000 satisfied customers and completed more than 10,000
                  projects. Our team of certified technicians brings decades of combined experience to every job,
                  ensuring quality workmanship and lasting results.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img src="/hvac-company-team-photo-professional-technicians.jpg" alt="HVAC Eagle Team" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-border text-center">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center text-balance">
              Our Approach
            </h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-xl">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Listen & Understand</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We start by listening to your needs and understanding your unique situation. Every home and business
                    is different, and we tailor our solutions accordingly.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-xl">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Assess & Recommend</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our certified technicians perform thorough assessments and provide honest recommendations. We'll
                    explain your options clearly and help you make informed decisions.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-xl">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Execute with Excellence</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We complete every job with precision and care, using quality materials and proven techniques. We
                    stay in constant communication until the job is done.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-xl">
                  4
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Follow Up & Support</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our relationship doesn't end when the job is complete. We provide ongoing support, maintenance
                    reminders, and are always here when you need us.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center text-balance">
              Certifications & Credentials
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center gap-3 bg-background p-6 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Ready to Work with Us?</h2>
            <p className="text-xl text-primary-foreground/90 mb-8 text-pretty leading-relaxed">
              Experience the HVAC Eagle difference. Get your free estimate today.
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
