import { Award, Users, Factory, CheckCircle2, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/modern-automotive-manufacturing-facility-exterior.jpg"
            alt="Parkash Automotive Facility"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight">
            Precision in Every Component
          </h1>
          <p className="text-xl sm:text-2xl text-white/90 mb-8 text-balance max-w-3xl mx-auto leading-relaxed">
            Trust in Every Partnership
          </p>
          <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Leading manufacturer of automotive sheet metal components, gaskets, shims, and washers since 1989
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/products">
              <Button size="lg" className="gradient-primary text-white border-0 px-8 py-6 text-base">
                Explore Products
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white/30 px-8 py-6 text-base hover:bg-white/20"
              >
                Request Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-4xl font-bold text-foreground mb-2">35+</h3>
              <p className="text-muted-foreground font-medium">Years of Excellence</p>
              <p className="text-sm text-muted-foreground mt-1">Since 1989</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="text-white" size={32} />
              </div>
              <h3 className="text-4xl font-bold text-foreground mb-2">ISO 9001</h3>
              <p className="text-muted-foreground font-medium">Certified Quality</p>
              <p className="text-sm text-muted-foreground mt-1">2015 Standard</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-4xl font-bold text-foreground mb-2">Global</h3>
              <p className="text-muted-foreground font-medium">Client Base</p>
              <p className="text-sm text-muted-foreground mt-1">Preferred Supplier</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Factory className="text-white" size={32} />
              </div>
              <h3 className="text-4xl font-bold text-foreground mb-2">300+</h3>
              <p className="text-muted-foreground font-medium">Ton Capacity</p>
              <p className="text-sm text-muted-foreground mt-1">Advanced Infrastructure</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Our Core Strengths</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Delivering excellence through precision engineering and unwavering commitment to quality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-shadow">
              <div className="text-6xl font-bold text-foreground mb-4">1</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Quality Assurance</h3>
              <p className="text-muted-foreground leading-relaxed">
                ISO 9001:2015 certified manufacturing processes ensuring consistent quality in every component we
                produce for our global clients.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-shadow">
              <div className="text-6xl font-bold text-foreground mb-4">2</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Advanced Infrastructure</h3>
              <p className="text-muted-foreground leading-relaxed">
                State-of-the-art machinery with 300+ ton capacity and 250mm deep draw capabilities for complex
                automotive components.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-shadow">
              <div className="text-6xl font-bold text-foreground mb-4">3</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Trusted Partnership</h3>
              <p className="text-muted-foreground leading-relaxed">
                Serving leading OEMs and Tier 1 suppliers with reliability, punctuality, and commitment to long-term
                business relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
              Precision Engineered Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Comprehensive range of automotive components manufactured to exacting standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/products#sheet-metal"
              className="group relative h-80 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src="/automotive-sheet-metal-components-manufacturing.jpg"
                alt="Sheet Metal Components"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Sheet Metal</h3>
                <p className="text-white/80 text-sm mb-4">Heat shields, wheel pressing, fenders</p>
                <span className="inline-flex items-center text-white text-sm font-medium">
                  Learn More <ArrowRight className="ml-2" size={16} />
                </span>
              </div>
            </Link>

            <Link
              href="/products#gaskets"
              className="group relative h-80 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src="/automotive-gaskets-cylinder-head-exhaust.jpg"
                alt="Gaskets"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Gaskets</h3>
                <p className="text-white/80 text-sm mb-4">Cylinder head, exhaust, spiral wound</p>
                <span className="inline-flex items-center text-white text-sm font-medium">
                  Learn More <ArrowRight className="ml-2" size={16} />
                </span>
              </div>
            </Link>

            <Link
              href="/products#shims"
              className="group relative h-80 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src="/precision-metal-shims-automotive-components.jpg"
                alt="Shims"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Shims</h3>
                <p className="text-white/80 text-sm mb-4">Copper, aluminum, CRC, red fibre</p>
                <span className="inline-flex items-center text-white text-sm font-medium">
                  Learn More <ArrowRight className="ml-2" size={16} />
                </span>
              </div>
            </Link>

            <Link
              href="/products#washers"
              className="group relative h-80 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src="/automotive-washers-precision-components.jpg"
                alt="Washers"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Washers</h3>
                <p className="text-white/80 text-sm mb-4">Various materials and specifications</p>
                <span className="inline-flex items-center text-white text-sm font-medium">
                  Learn More <ArrowRight className="ml-2" size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
                Advanced Manufacturing Capabilities
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our state-of-the-art facility combines cutting-edge technology with decades of expertise to deliver
                precision components that meet the most demanding specifications.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Deep Draw Technology</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      300+ ton capacity with 250mm deep draw for complex geometries
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Multi-Material Expertise</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      HRC, CRC, stainless steel, copper, aluminum, and brass processing
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Comprehensive Finishing</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      MIG, spot, and arc welding with precision machining and surface treatments
                    </p>
                  </div>
                </div>
              </div>

              <Link href="/manufacturing" className="inline-block mt-8">
                <Button size="lg" className="gradient-primary text-white border-0">
                  View Capabilities
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>

            <div className="relative h-[600px] rounded-2xl overflow-hidden">
              <img
                src="/modern-automotive-manufacturing-machinery-precisio.jpg"
                alt="Manufacturing Facility"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
            Ready to Partner with Excellence?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-balance max-w-2xl mx-auto leading-relaxed">
            Join leading OEMs and Tier 1 suppliers who trust Parkash Automotive for precision components and reliable
            partnerships.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="gradient-primary text-white border-0 px-8 py-6 text-base">
                Request a Quote
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="px-8 py-6 text-base bg-transparent">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
