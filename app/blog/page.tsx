import { Calendar, Clock, ArrowRight, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const categories = [
  "All Posts",
  "Maintenance Tips",
  "Energy Efficiency",
  "Seasonal Advice",
  "HVAC Technology",
  "Indoor Air Quality",
]

const featuredPost = {
  id: 1,
  title: "10 Signs Your HVAC System Needs Immediate Attention",
  excerpt:
    "Don't wait until your system breaks down completely. Learn the warning signs that indicate your HVAC system needs professional service before it's too late.",
  category: "Maintenance Tips",
  date: "March 15, 2024",
  readTime: "8 min read",
  image: "/hvac-technician-inspecting-system.jpg",
  author: "John Smith",
  featured: true,
}

const blogPosts = [
  {
    id: 2,
    title: "How to Reduce Your Energy Bills This Summer",
    excerpt:
      "Discover practical tips and strategies to keep your home cool while minimizing energy consumption and lowering your utility bills.",
    category: "Energy Efficiency",
    date: "March 12, 2024",
    readTime: "6 min read",
    image: "/energy-efficient-thermostat.jpg",
    author: "Sarah Johnson",
  },
  {
    id: 3,
    title: "Spring HVAC Maintenance Checklist",
    excerpt:
      "Get your system ready for the cooling season with our comprehensive spring maintenance checklist for homeowners.",
    category: "Seasonal Advice",
    date: "March 8, 2024",
    readTime: "5 min read",
    image: "/spring-hvac-maintenance.jpg",
    author: "Mike Davis",
  },
  {
    id: 4,
    title: "Understanding SEER Ratings: What You Need to Know",
    excerpt:
      "Learn how SEER ratings work and why they matter when choosing a new air conditioning system for your home.",
    category: "HVAC Technology",
    date: "March 5, 2024",
    readTime: "7 min read",
    image: "/hvac-seer-rating-label.jpg",
    author: "Emily Chen",
  },
  {
    id: 5,
    title: "Improving Indoor Air Quality in Your Home",
    excerpt:
      "Explore effective methods to enhance the air quality in your home and create a healthier living environment for your family.",
    category: "Indoor Air Quality",
    date: "March 1, 2024",
    readTime: "6 min read",
    image: "/indoor-air-quality-home.jpg",
    author: "David Wilson",
  },
  {
    id: 6,
    title: "Heat Pump vs. Traditional HVAC: Which is Right for You?",
    excerpt:
      "Compare heat pumps and traditional HVAC systems to determine the best heating and cooling solution for your home.",
    category: "HVAC Technology",
    date: "February 28, 2024",
    readTime: "8 min read",
    image: "/heat-pump-outdoor-unit.jpg",
    author: "John Smith",
  },
  {
    id: 7,
    title: "Winter Preparation: Protecting Your HVAC System",
    excerpt:
      "Essential steps to prepare your heating system for winter and ensure reliable performance during the coldest months.",
    category: "Seasonal Advice",
    date: "February 25, 2024",
    readTime: "5 min read",
    image: "/winter-hvac-preparation.jpg",
    author: "Sarah Johnson",
  },
  {
    id: 8,
    title: "The Benefits of Smart Thermostats",
    excerpt:
      "Discover how smart thermostats can improve comfort, save energy, and give you better control over your home's climate.",
    category: "HVAC Technology",
    date: "February 20, 2024",
    readTime: "6 min read",
    image: "/smart-thermostat-wall.jpg",
    author: "Mike Davis",
  },
  {
    id: 9,
    title: "Common HVAC Myths Debunked",
    excerpt: "Separate fact from fiction as we debunk the most common myths about heating and cooling systems.",
    category: "Maintenance Tips",
    date: "February 15, 2024",
    readTime: "7 min read",
    image: "/hvac-myths-facts.jpg",
    author: "Emily Chen",
  },
]

export default function BlogPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">HVAC Insights & Tips</h1>
            <p className="text-xl text-primary-foreground/90 mb-8 text-pretty leading-relaxed">
              Expert advice, maintenance tips, and industry insights to keep your HVAC system running efficiently
            </p>
            <div className="max-w-md mx-auto">
              <form className="flex gap-2">
                <Input
                  type="search"
                  placeholder="Search articles..."
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                />
                <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Search
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-background border-b border-border sticky top-20 z-40 backdrop-blur-md bg-background/95">
        <div className="container mx-auto px-4">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors bg-muted hover:bg-accent hover:text-accent-foreground"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-bold text-foreground">Featured Article</h2>
          </div>
          <Card className="border-border overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="aspect-[4/3] lg:aspect-auto">
                <img
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 w-fit">
                  {featuredPost.category}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                  {featuredPost.title}
                </h3>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </div>
                </div>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground w-fit">
                  Read Full Article
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-12">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="border-border overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-3">
                    {post.category}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <Button variant="ghost" className="p-0 h-auto text-accent hover:text-accent/80 hover:bg-transparent">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Stay Updated with HVAC Tips</h2>
            <p className="text-lg text-primary-foreground/90 mb-8 text-pretty leading-relaxed">
              Subscribe to our newsletter for expert HVAC advice, maintenance reminders, and exclusive offers
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
              />
              <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
