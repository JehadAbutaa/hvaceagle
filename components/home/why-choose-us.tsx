import { CheckCircle2 } from "lucide-react"

const reasons = [
  "Over 20 years of industry experience",
  "Licensed and insured technicians",
  "Free estimates on all installations",
  "24/7 emergency service available",
  "Residential and commercial expertise",
  "Energy-efficient solutions",
  "Competitive pricing and financing options",
  "Constant communication until job completion",
]

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Why Choose <span className="text-accent">HVAC Eagle?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We're not just another HVAC company. We're your trusted partner in comfort, committed to delivering
              exceptional service and lasting solutions.
            </p>
            <ul className="space-y-4">
              {reasons.map((reason, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img src="/professional-hvac-technician-working-on-modern-air.jpg" alt="HVAC Technician" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-8 rounded-xl shadow-xl">
              <div className="text-4xl font-bold mb-1">20+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
