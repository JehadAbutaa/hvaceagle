"use client"

import type React from "react"

import { useState } from "react"
import { Phone, Mail, Clock, MapPin, Send, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "973-609-7911",
    link: "tel:973-609-7911",
    description: "Call us for immediate assistance",
  },
  {
    icon: Mail,
    title: "Email",
    details: "info@hvacEAGLE.com",
    link: "mailto:info@hvacEAGLE.com",
    description: "Send us your questions",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: "Mon-Fri: 08:00 am – 05:00 pm",
    description: "24/7 Emergency Service Available",
  },
  {
    icon: MapPin,
    title: "Service Area",
    details: "Northern New Jersey",
    description: "Serving residential & commercial",
  },
]

const services = [
  "HVAC Installation",
  "Repair Services",
  "Maintenance Plan",
  "Emergency Service",
  "Ductwork",
  "Indoor Air Quality",
  "Other",
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  if (res.ok) {
    setIsSubmitted(true);
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  } else {
    alert("Failed to send message. Please try again.");
  }
};


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      {/* <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Get in Touch</h1>
            <p className="text-xl text-primary-foreground/90 text-pretty leading-relaxed">
              Ready to improve your comfort? Contact us for a free estimate or emergency service
            </p>
          </div>
        </div>
      </section> */}

     

      {/* Contact Form & Map */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Request a Free Estimate</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Fill out the form below and we'll get back to you within 24 hours
              </p>

              {isSubmitted ? (
                <Card className="border-accent bg-accent/5">
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                    <p className="text-muted-foreground">We've received your message and will contact you shortly.</p>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-border">
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="(555) 123-4567"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service">Service Needed *</Label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          required
                        >
                          <option value="">Select a service</option>
                          {services.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your HVAC needs..."
                          rows={5}
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Service Area</h3>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d97017.07670491894!2d-74.243!3d40.860!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1728147650000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Service Area Map"
                  />
                </div>
              </div>

              <Card className="border-border bg-accent/5">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-4">Emergency Service</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    HVAC emergencies don't wait for business hours. We offer 24/7 emergency service for urgent heating
                    and cooling issues.
                  </p>
                  <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    <a href="tel:973-609-7911">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Emergency Line
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-4">Why Choose HVAC Eagle?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">20+ years of trusted service</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Certified & licensed technicians</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Upfront pricing, no hidden fees</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">100% satisfaction guarantee</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Same-day service available</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Do you offer free estimates?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Yes! We provide free, no-obligation estimates for all HVAC installations and major repairs. Contact
                    us to schedule your free consultation.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">What areas do you service?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We proudly serve all of Northern New Jersey, including Essex, Morris, Union, and Bergen counties.
                    Call us to confirm service in your specific area.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">How quickly can you respond?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    For emergencies, we offer same-day service when available. For routine service, we typically
                    schedule within 24-48 hours of your call.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Do you offer financing options?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Yes, we offer flexible financing options for HVAC installations and major repairs. Ask about our
                    current financing programs when you contact us.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  )
}
