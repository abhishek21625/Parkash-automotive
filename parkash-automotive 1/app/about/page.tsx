import { Target, Eye, Heart, Activity, Lightbulb, Users2 } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/automotive-factory-team-workers-manufacturing.jpg"
            alt="Parkash Automotive Team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 text-balance">About Parkash Automotive</h1>
          <p className="text-xl text-white/90 text-balance leading-relaxed">
            Three decades of precision engineering excellence in automotive component manufacturing
          </p>
        </div>
      </section>

      {/* Company History */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Our Journey Since 1989</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 1989, Parkash Automotive Industries (P) Ltd. has grown from a small workshop to a leading
                  manufacturer of precision automotive components, serving global OEMs and Tier 1 suppliers.
                </p>
                <p>
                  Our journey has been marked by continuous investment in technology, unwavering commitment to quality,
                  and a deep understanding of our clients' evolving needs. Today, we operate a state-of-the-art facility
                  in IMT Faridabad with advanced machinery capable of handling complex manufacturing requirements.
                </p>
                <p>
                  With ISO 9001:2015 certification and a team of skilled professionals, we have established ourselves as
                  a trusted partner in the automotive supply chain, known for precision, reliability, and innovation.
                </p>
              </div>
            </div>

            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img
                src="/automotive-manufacturing-facility-history-legacy.jpg"
                alt="Manufacturing Facility"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              The principles that guide every decision and action at Parkash Automotive
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <Heart className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Sincerity</h3>
              <p className="text-muted-foreground leading-relaxed">
                Honest and transparent relationships with clients, suppliers, and team members built on trust and
                integrity.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <Activity className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Effort</h3>
              <p className="text-muted-foreground leading-relaxed">
                Continuous dedication to excellence, pushing boundaries, and delivering beyond expectations in every
                project.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Self-Examination</h3>
              <p className="text-muted-foreground leading-relaxed">
                Regular assessment and improvement of our processes, quality standards, and operational efficiency.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <Users2 className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Health</h3>
              <p className="text-muted-foreground leading-relaxed">
                Prioritizing the well-being and safety of our workforce while maintaining a sustainable work
                environment.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <Target className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Simplicity</h3>
              <p className="text-muted-foreground leading-relaxed">
                Streamlined processes and clear communication that eliminate complexity and enhance efficiency.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <Eye className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Transparency</h3>
              <p className="text-muted-foreground leading-relaxed">
                Open communication and accountability in all our business dealings and manufacturing processes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-card p-12 rounded-2xl border border-border">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mb-6">
                <Eye className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be recognized globally as the most trusted and innovative manufacturer of precision automotive
                components, setting industry benchmarks for quality, reliability, and customer satisfaction.
              </p>
            </div>

            <div className="bg-card p-12 rounded-2xl border border-border">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mb-6">
                <Target className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To deliver precision-engineered automotive components that exceed customer expectations through
                continuous innovation, advanced manufacturing capabilities, and an unwavering commitment to quality and
                excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">World-Class Infrastructure</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Advanced facilities and equipment enabling precision manufacturing at scale
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                <img
                  src="/automotive-tool-room-precision-equipment.jpg"
                  alt="Tool Room"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Advanced Tool Room</h3>
              <p className="text-muted-foreground leading-relaxed">
                In-house tool design and manufacturing capabilities for custom tooling solutions
              </p>
            </div>

            <div className="text-center">
              <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                <img
                  src="/automotive-production-line-machinery.jpg"
                  alt="Production Line"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Production Machinery</h3>
              <p className="text-muted-foreground leading-relaxed">
                State-of-the-art presses and forming equipment with 300+ ton capacity
              </p>
            </div>

            <div className="text-center">
              <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                <img
                  src="/automotive-quality-control-inspection-lab.jpg"
                  alt="Quality Control"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Quality Control Lab</h3>
              <p className="text-muted-foreground leading-relaxed">
                Comprehensive testing and inspection facilities ensuring consistent quality
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
