import { Button } from "@/components/ui/button"
import { Phone, Mail } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Ready to Experience Superior HVAC Service?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 text-pretty leading-relaxed">
            Get your free estimate today. We stay in constant communication until the job is done.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8">
              <Link href="/contact">
                <Mail className="mr-2 w-5 h-5" />
                Get Free Estimate
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 bg-transparent"
            >
              <a href="tel:973-609-7911">
                <Phone className="mr-2 w-5 h-5" />
                Call 973-609-7911
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
