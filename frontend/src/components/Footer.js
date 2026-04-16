import { Link } from "react-router-dom";
import { Plane, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-[#0A0E0B] text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl bg-[#1B4332] flex items-center justify-center">
                <Plane className="w-5 h-5 text-white rotate-[-45deg]" />
              </div>
              <span className="font-bold text-xl tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
                SkySpray<span className="text-[#95D5B2]"> Ag</span>
              </span>
            </Link>
            <p className="text-[#9CA3AF] text-sm leading-relaxed max-w-xs">
              Precision agriculture from above. Helping Ontario farmers optimize yields with advanced drone technology.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide uppercase text-[#95D5B2] mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Services
            </h4>
            <ul className="space-y-3">
              {["Crop Scouting", "Field Mapping", "Drone Seeding", "Drone Spraying (Coming Soon)"].map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-[#9CA3AF] text-sm hover:text-white transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide uppercase text-[#95D5B2] mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { to: "/about", label: "About Us" },
                { to: "/how-it-works", label: "How It Works" },
                { to: "/pricing", label: "Pricing" },
                { to: "/faq", label: "FAQ" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[#9CA3AF] text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide uppercase text-[#95D5B2] mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Get In Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-[#9CA3AF] text-sm">
                <Mail className="w-4 h-4 shrink-0" />
                info@skysprayag.ca
              </li>
              <li className="flex items-center gap-2 text-[#9CA3AF] text-sm">
                <Phone className="w-4 h-4 shrink-0" />
                1-800-SKY-SPRAY
              </li>
              <li className="flex items-center gap-2 text-[#9CA3AF] text-sm">
                <MapPin className="w-4 h-4 shrink-0" />
                Ontario, Canada
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#6B7280] text-xs">
            &copy; {new Date().getFullYear()} SkySpray Ag. All rights reserved.
          </p>
          <p className="text-[#6B7280] text-xs">
            Precision Agriculture &middot; Ontario, Canada
          </p>
        </div>
      </div>
    </footer>
  );
}
