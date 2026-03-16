"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, CheckCircle2, Clock, Headphones, Mail, MapPin, Star, Truck, Sparkles, Zap, Heart, Info, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free shipping on orders over $50. Fast delivery to your doorstep.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Star,
    title: "Best Sellers",
    description: "Discover the most popular books curated by our readers.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Headphones,
    title: "Audio Books",
    description: "Enjoy thousands of audiobooks for on-the-go listening.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock customer support for all your queries.",
    gradient: "from-green-500 to-emerald-500",
  },
]

const categories = [
  { name: "Fiction", count: 1200, badge: "Popular" },
  { name: "Non-Fiction", count: 850, badge: null },
  { name: "Science", count: 430, badge: null },
  { name: "Business", count: 320, badge: "New" },
  { name: "Children", count: 680, badge: null },
  { name: "Biography", count: 290, badge: null },
]

const bestSellers = [
  { title: "The Midnight Library", author: "Matt Haig", price: "$14.99", rating: 4.8 },
  { title: "Atomic Habits", author: "James Clear", price: "$16.99", rating: 4.9 },
  { title: "Project Hail Mary", author: "Andy Weir", price: "$18.99", rating: 4.7 },
  { title: "The Psychology of Money", author: "Morgan Housel", price: "$15.99", rating: 4.6 },
]

export function LandingContent() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-indigo-100 via-background to-background dark:from-indigo-950/40 dark:via-background dark:to-background" />
          <div className="absolute top-1/4 -left-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col items-center text-center gap-6 max-w-4xl mx-auto">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Over 5,000 Titles Available
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Discover Your Next{" "}
              <span className="bg-gradient-to-r from-primary via-primary to-purple-500 bg-clip-text text-transparent">
                Favorite Book
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Your neighborhood bookstore bringing the joy of reading to everyone. 
              Explore thousands of titles across all genres with expert recommendations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button asChild size="lg" className="gap-2 text-base px-8">
                <Link href="#products">
                  Browse Collection <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link href="#about">
                  Learn More
                </Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-8 mt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>50K+ Books Sold</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-red-500" />
                <span>10K+ Happy Readers</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-500" />
                <span>2K+ Authors</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center gap-4 mb-16">
            <Badge variant="outline" className="px-3 py-1 text-sm">
              <Zap className="w-3.5 h-3.5 mr-1.5" />
              Why Choose Us
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Built for Book Lovers
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              We&apos;re more than just a bookstore - we&apos;re a community of book lovers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-muted hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <Badge variant="outline" className="px-3 py-1 text-sm mb-4">
                <Info className="w-3.5 h-3.5 mr-1.5" />
                About Us
              </Badge>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
                About Kilo
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2020, Kilo has been a sanctuary for book lovers in our community. 
                  We believe that every person deserves access to the transformative power of reading.
                </p>
                <p>
                  Our carefully curated selection features both beloved classics and contemporary 
                  masterpieces. We take pride in offering personalized recommendations and 
                  creating a warm, inviting atmosphere for all visitors.
                </p>
                <p>
                  Whether you&apos;re a voracious reader or just starting your reading journey, 
                  our passionate team is here to help you find your next great adventure.
                </p>
              </div>
              
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Books Sold", value: "50K+" },
                  { label: "Happy Readers", value: "10K+" },
                  { label: "Categories", value: "20+" },
                  { label: "Authors", value: "2K+" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors">
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-3xl blur-2xl" />
              <Card className="relative border-muted/50">
                <CardHeader>
                  <CardTitle>Our Values</CardTitle>
                  <CardDescription>What drives us every day</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm">Promote literacy and love for reading</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm">Support local authors and publishers</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm">Create an inclusive reading community</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm">Sustainably source and distribute books</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Products/Categories Section */}
      <section id="products" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center gap-4 mb-16">
            <Badge variant="outline" className="px-3 py-1 text-sm">
              <Package className="w-3.5 h-3.5 mr-1.5" />
              Our Collection
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Browse by Category
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Explore our vast collection across various genres and topics.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-16">
            {categories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30 transition-all duration-300 cursor-pointer group border-muted">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                  {category.badge && (
                    <Badge variant="default" className="bg-primary">{category.badge}</Badge>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{category.count} books</p>
                  <div className="flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-2 font-medium">
                    Explore <ArrowRight className="h-3 w-3 ml-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Best Sellers */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center mb-8">Best Sellers</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {bestSellers.map((book, index) => (
                <Card key={index} className="hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-2 group overflow-hidden">
                  <div className="aspect-3/4 bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <BookOpen className="h-16 w-16 text-primary/40 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <CardContent className="p-4">
                    <h4 className="font-semibold truncate">{book.title}</h4>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-primary">{book.price}</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{book.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <Badge variant="outline" className="px-3 py-1 text-sm mb-4">
                <Mail className="w-3.5 h-3.5 mr-1.5" />
                Get in Touch
              </Badge>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Let&apos;s Connect
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Have questions about a book or need a recommendation? 
                We&apos;d love to hear from you!
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Visit Us</h3>
                    <p className="text-muted-foreground text-sm">
                      123 Book Street, Reading City, RC 12345
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email Us</h3>
                    <p className="text-muted-foreground text-sm">
                      hello@kilo.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Hours</h3>
                    <p className="text-muted-foreground text-sm">
                      Mon-Sat: 9AM - 9PM<br />
                      Sunday: 10AM - 6PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="border-muted/50">
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
                <CardDescription>
                  We&apos;ll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="first-name" className="text-sm font-medium">
                        First name
                      </label>
                      <input
                        id="first-name"
                        type="text"
                        placeholder="John"
                        className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="last-name" className="text-sm font-medium">
                        Last name
                      </label>
                      <input
                        id="last-name"
                        type="text"
                        placeholder="Doe"
                        className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message
                    </label>
                    <textarea
                      id="message"
                      placeholder="Tell us about your reading interests..."
                      className="flex min-h-[120px] w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 resize-none"
                    />
                  </div>
                  
                  <Button className="w-full" size="lg">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary text-primary-foreground">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="font-bold">Kilo</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Kilo. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
