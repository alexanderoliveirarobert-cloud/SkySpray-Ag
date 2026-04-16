import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Plane } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isHome = location.pathname === "/";
  const isTransparent = isHome && !scrolled;

  return (
    <header
      data-testid="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F9F9F6]/80 backdrop-blur-xl border-b border-[#D3D7D4]/50 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to="/" data-testid="logo-link" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-[#1B4332] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Plane className="w-5 h-5 text-white rotate-[-45deg]" />
            </div>
            <span className={`font-bold text-xl tracking-tight transition-colors ${isTransparent ? "text-white" : "text-[#0A0E0B]"}`} style={{ fontFamily: "'Outfit', sans-serif" }}>
              SkySpray<span className={isTransparent ? "text-[#95D5B2]" : "text-[#1B4332]"}> Ag</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" data-testid="desktop-nav">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-testid={`nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? isTransparent
                      ? "bg-white/20 text-white"
                      : "bg-[#D8F3DC] text-[#1B4332]"
                    : isTransparent
                      ? "text-white/80 hover:text-white hover:bg-white/10"
                      : "text-[#4A5D53] hover:text-[#1B4332] hover:bg-[#D8F3DC]/50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              data-testid="nav-cta-quote"
              className="ml-3 bg-[#1B4332] text-white rounded-full px-5 py-2.5 text-sm font-medium hover:bg-[#1B4332]/90 transition-colors"
            >
              Get a Quote
            </Link>
          </nav>

          <button
            data-testid="mobile-menu-toggle"
            className="lg:hidden p-2 rounded-lg hover:bg-[#D8F3DC]/50 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className={`w-6 h-6 ${isTransparent ? "text-white" : "text-[#0A0E0B]"}`} /> : <Menu className={`w-6 h-6 ${isTransparent ? "text-white" : "text-[#0A0E0B]"}`} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div data-testid="mobile-nav" className="lg:hidden bg-[#F9F9F6]/95 backdrop-blur-xl border-b border-[#D3D7D4]/50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-testid={`mobile-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? "bg-[#D8F3DC] text-[#1B4332]"
                    : "text-[#4A5D53] hover:bg-[#D8F3DC]/30"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              data-testid="mobile-nav-cta-quote"
              className="mt-2 bg-[#1B4332] text-white rounded-full px-5 py-3 text-sm font-medium text-center hover:bg-[#1B4332]/90 transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
