import { Shield, Target, CheckCircle2, Award, FileCheck, TrendingUp } from "lucide-react"

export default function QualityPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/quality-control-inspection-automotive-manufacturing.jpg"
            alt="Quality Control"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 text-balance">Quality Assurance</h1>
          <p className="text-xl text-white/90 text-balance leading-relaxed">
            ISO 9001:2015 certified processes ensuring excellence in every component
          </p>
        </div>
      </section>

      {/* Quality Policy */}
      <section className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card p-12 rounded-2xl border-2 border-primary/20">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center">
                <Shield className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Our Quality Policy</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              At Parkash Automotive Industries, quality is not just a goal—it is the foundation of everything we do. We
              are committed to:
            </p>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                <span className="leading-relaxed">
                  Delivering products that consistently meet or exceed customer specifications and expectations
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                <span className="leading-relaxed">
                  Maintaining ISO 9001:2015 standards throughout our manufacturing processes
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                <span className="leading-relaxed">
                  Continuous improvement of our quality management system through regular audits and assessments
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                <span className="leading-relaxed">
                  Investing in employee training and development to maintain the highest standards of workmanship
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                <span className="leading-relaxed">
                  Building long-term partnerships based on trust, reliability, and consistent quality delivery
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quality Objectives */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Quality Objectives</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Measurable goals that drive our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <Target className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Zero Defects</h3>
              <p className="text-muted-foreground leading-relaxed">
                Striving for zero-defect manufacturing through rigorous quality control at every stage of production
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Continuous Improvement</h3>
              <p className="text-muted-foreground leading-relaxed">
                Regular process optimization and implementation of best practices to enhance quality and efficiency
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <CheckCircle2 className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Customer Satisfaction</h3>
              <p className="text-muted-foreground leading-relaxed">
                Achieving 100% on-time delivery and maintaining customer satisfaction ratings above 95%
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <FileCheck className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Process Compliance</h3>
              <p className="text-muted-foreground leading-relaxed">
                100% adherence to documented procedures and ISO 9001:2015 requirements across all operations
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <Award className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Supplier Quality</h3>
              <p className="text-muted-foreground leading-relaxed">
                Maintaining approved supplier lists and conducting regular audits to ensure material quality
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-6">
                <Shield className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Traceability</h3>
              <p className="text-muted-foreground leading-relaxed">
                Complete traceability of materials and processes from raw material to finished product delivery
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Certifications & Standards</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Recognized quality management systems and industry certifications
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-card p-10 rounded-2xl border-2 border-primary/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center">
                    <Award className="text-white" size={40} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-foreground">ISO 9001:2015</h3>
                    <p className="text-muted-foreground">Quality Management System</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our ISO 9001:2015 certification demonstrates our commitment to maintaining the highest standards of
                  quality management. This internationally recognized certification ensures that our processes,
                  procedures, and systems consistently deliver products that meet customer and regulatory requirements.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                    <span className="text-sm text-muted-foreground">Regular third-party audits and assessments</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                    <span className="text-sm text-muted-foreground">Documented quality management procedures</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                    <span className="text-sm text-muted-foreground">Continuous improvement and corrective actions</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img
                src="/iso-certification-quality-management-automotive.jpg"
                alt="ISO Certification"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Quality Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Comprehensive quality control at every stage of manufacturing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card p-6 rounded-2xl border border-border">
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Incoming Inspection</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Rigorous inspection of raw materials and components to ensure they meet specifications
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border">
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">In-Process Control</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Continuous monitoring and inspection during manufacturing to catch defects early
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border">
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Final Inspection</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Comprehensive testing and verification of finished products before shipment
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border">
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Documentation</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Complete records and traceability for every batch and component produced
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
