import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              HVAC <span className="text-accent">EAGLE</span>
            </h3>
            <p className="text-sm text-primary-foreground/80 mb-4 leading-relaxed">
              American Eagle Air Conditioning & Heating - Your trusted HVAC partner for over 20 years. We stay in
              constant communication until the job is done.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/services#installation"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  HVAC Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/services#repair"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Repair Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services#maintenance"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Maintenance Plans
                </Link>
              </li>
              <li>
                <Link
                  href="/services#ductwork"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Ductwork
                </Link>
              </li>
              <li>
                <Link
                  href="/services#air-quality"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Indoor Air Quality
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="tel:973-609-7911" className="hover:text-accent transition-colors">
                  973-609-7911
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@hvacEAGLE.com" className="hover:text-accent transition-colors">
                  info@hvacEAGLE.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Mon-Fri: 08:00 am – 05:00 pm</span>
              </li>
            </ul>

         
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {currentYear} American Eagle Air Conditioning & Heating. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
