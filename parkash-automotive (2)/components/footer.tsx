import Link from "next/link"
import { Mail, Phone, MapPin, Linkedin, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-dark text-dark-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <div>
                <div className="font-bold text-base leading-tight">Parkash Automotive</div>
                <div className="text-xs text-muted-foreground">Industries (P) Ltd.</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Precision in Every Component. Trust in Every Partnership.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/quality" className="text-sm text-muted-foreground hover:text-white transition-colors">
                  Quality & Certifications
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-sm text-muted-foreground hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/manufacturing"
                  className="text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  Manufacturing
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Products</h3>
            <ul className="space-y-3">
              <li className="text-sm text-muted-foreground">Sheet Metal Components</li>
              <li className="text-sm text-muted-foreground">Gaskets</li>
              <li className="text-sm text-muted-foreground">Shims</li>
              <li className="text-sm text-muted-foreground">Washers</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>IMT Faridabad, Haryana, India</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={16} className="flex-shrink-0" />
                <span>+91 XXX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={16} className="flex-shrink-0" />
                <span>info@parkashautomotive.com</span>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-muted-foreground hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/20 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 Parkash Automotive Industries (P) Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">ISO 9001:2015 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
