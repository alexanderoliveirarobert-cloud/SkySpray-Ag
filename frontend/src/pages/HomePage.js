import { Link } from "react-router-dom";
import { ArrowRight, Scan, Map, Sprout, TrendingUp, Clock, DollarSign } from "lucide-react";

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1619719826894-89d6c4fd5739?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxhZ3JpY3VsdHVyZSUyMGRyb25lfGVufDB8fHx8MTc3NjMwNDYyNHww&ixlib=rb-4.1.0&q=85",
  scouting: "https://images.unsplash.com/photo-1662585445239-6906fa73d9f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxjcm9wJTIwZmllbGQlMjBhZXJpYWx8ZW58MHx8fHwxNzc2MzA0NjI0fDA&ixlib=rb-4.1.0&q=85",
  mapping: "https://images.unsplash.com/photo-1700503794627-6ea640996129?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwyfHxncmVlbiUyMGNyb3BzfGVufDB8fHx8MTc3NjMwNDY0MHww&ixlib=rb-4.1.0&q=85",
  tractor: "https://images.unsplash.com/photo-1594771804886-a933bb2d609b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwxfHx0cmFjdG9yJTIwZmllbGR8ZW58MHx8fHwxNzc2MzA0NjQwfDA&ixlib=rb-4.1.0&q=85",
};

const services = [
  {
    icon: Scan,
    title: "Crop Scouting",
    desc: "NDVI imaging and plant health insights to detect stress, disease, and nutrient deficiencies early.",
    image: IMAGES.scouting,
  },
  {
    icon: Map,
    title: "Field Mapping",
    desc: "High-resolution aerial maps for precise field analysis, drainage planning, and boundary surveys.",
    image: IMAGES.mapping,
  },
  {
    icon: Sprout,
    title: "Drone Seeding",
    desc: "Efficient aerial seeding and spreading for cover crops, fertilizer, and hard-to-reach areas.",
    image: IMAGES.tractor,
  },
];

const benefits = [
  { icon: Clock, title: "Save Time", desc: "Cover hundreds of acres in hours, not days. Faster insights, faster decisions." },
  { icon: DollarSign, title: "Reduce Costs", desc: "Lower input costs through precision application. Only treat what needs treating." },
  { icon: TrendingUp, title: "Better Yields", desc: "Data-driven crop insights help you optimize every acre for maximum return." },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section data-testid="hero-section" className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={IMAGES.hero}
            alt="Agriculture drone flying over green field"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-32">
          <div className="max-w-2xl">
            <p className="animate-fade-up text-sm tracking-wide uppercase font-medium text-[#95D5B2] mb-4">
              Precision Agriculture from Above
            </p>
            <h1
              className="animate-fade-up-delay-1 text-5xl sm:text-6xl tracking-tight font-bold text-white leading-[1.08]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Smarter Farming Starts with Drone Technology
            </h1>
            <p className="animate-fade-up-delay-2 mt-6 text-lg text-white/80 leading-relaxed max-w-xl">
              SkySpray Ag delivers aerial crop scouting, precision mapping, and drone seeding for Ontario's forward-thinking farmers. See your fields like never before.
            </p>
            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                data-testid="hero-cta-quote"
                className="bg-[#1B4332] text-white rounded-full px-7 py-3.5 font-medium hover:bg-[#1B4332]/90 transition-colors inline-flex items-center gap-2"
              >
                Get a Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                data-testid="hero-cta-services"
                className="bg-white/15 backdrop-blur-sm text-white border border-white/20 rounded-full px-7 py-3.5 font-medium hover:bg-white/25 transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section data-testid="services-overview" className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm tracking-wide uppercase font-medium text-[#1B4332] mb-3">What We Do</p>
            <h2
              className="text-4xl sm:text-5xl tracking-tight font-bold text-[#0A0E0B]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Drone Services Built for Modern Agriculture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, i) => (
              <div
                key={service.title}
                data-testid={`service-card-${i}`}
                className="group bg-white border border-[#D3D7D4] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <div className="w-10 h-10 rounded-xl bg-[#D8F3DC] flex items-center justify-center mb-4">
                    <service.icon className="w-5 h-5 text-[#1B4332]" />
                  </div>
                  <h3
                    className="text-xl font-semibold text-[#0A0E0B] mb-2"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-[#4A5D53] text-sm leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              data-testid="services-view-all"
              className="inline-flex items-center gap-2 text-[#1B4332] font-medium hover:gap-3 transition-all"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section data-testid="benefits-section" className="py-24 sm:py-32 bg-[#0A0E0B]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm tracking-wide uppercase font-medium text-[#95D5B2] mb-3">The Advantage</p>
            <h2
              className="text-4xl sm:text-5xl tracking-tight font-bold text-white"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Why Farmers Choose Drone Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {benefits.map((b, i) => (
              <div
                key={b.title}
                data-testid={`benefit-card-${i}`}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1B4332] flex items-center justify-center mb-5">
                  <b.icon className="w-6 h-6 text-[#95D5B2]" />
                </div>
                <h3
                  className="text-xl font-semibold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {b.title}
                </h3>
                <p className="text-[#9CA3AF] text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section data-testid="cta-section" className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="bg-[#1B4332] rounded-3xl p-12 sm:p-16 text-center">
            <h2
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Ready to See Your Farm from a New Perspective?
            </h2>
            <p className="text-white/70 max-w-lg mx-auto mb-8 text-base leading-relaxed">
              Book a free consultation and discover how drone technology can improve your crop management and reduce costs.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                data-testid="cta-get-quote"
                className="bg-white text-[#1B4332] rounded-full px-7 py-3.5 font-medium hover:bg-white/90 transition-colors inline-flex items-center gap-2"
              >
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/how-it-works"
                data-testid="cta-how-works"
                className="border border-white/30 text-white rounded-full px-7 py-3.5 font-medium hover:bg-white/10 transition-colors"
              >
                See How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
