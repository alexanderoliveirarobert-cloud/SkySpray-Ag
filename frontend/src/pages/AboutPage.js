import { Shield, Award, Leaf, Target } from "lucide-react";

const IMAGES = {
  farmer: "https://images.unsplash.com/photo-1758524052101-db20bc203b41?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwxfHxmYXJtZXIlMjB0YWJsZXR8ZW58MHx8fHwxNzc2MzA0NjQwfDA&ixlib=rb-4.1.0&q=85",
  hero: "https://images.unsplash.com/photo-1619719826894-89d6c4fd5739?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxhZ3JpY3VsdHVyZSUyMGRyb25lfGVufDB8fHx8MTc3NjMwNDYyNHww&ixlib=rb-4.1.0&q=85",
};

const values = [
  {
    icon: Shield,
    title: "Safety First",
    desc: "Every flight follows strict safety protocols. We maintain full compliance with Transport Canada RPAS regulations and carry comprehensive insurance for every operation.",
  },
  {
    icon: Award,
    title: "Certified Operations",
    desc: "Our pilots hold advanced RPAS certificates aligned with Transport Canada requirements. We stay current with evolving regulations to protect you and your land.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practice",
    desc: "Drones reduce the need for heavy field equipment, minimise soil compaction, and enable precise input application — using less chemical while covering more ground.",
  },
  {
    icon: Target,
    title: "Data-Driven Results",
    desc: "We don't just fly drones — we deliver actionable insights. Every report is designed to help you make better decisions at the right time in the growing season.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-sm tracking-wide uppercase font-medium text-[#1B4332] mb-3">About SkySpray Ag</p>
              <h1
                className="text-5xl sm:text-6xl tracking-tight font-bold text-[#0A0E0B] leading-[1.08]"
                style={{ fontFamily: "'Outfit', sans-serif" }}
                data-testid="about-page-title"
              >
                Built for Ontario Farms, from the Ground Up
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#4A5D53] leading-relaxed">
                SkySpray Ag started with a simple idea: Ontario's farmers deserve access to the same precision agriculture technology used on the largest operations in the world — without the massive price tag.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src={IMAGES.farmer}
                alt="Agronomist working with technology in the field"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section data-testid="about-story" className="py-24 sm:py-32 bg-[#0A0E0B]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src={IMAGES.hero}
                alt="Drone in flight over agricultural field"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm tracking-wide uppercase font-medium text-[#95D5B2] mb-3">Our Story</p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white mb-6"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Local Roots, Future Vision
              </h2>
              <div className="space-y-4 text-[#9CA3AF] leading-relaxed">
                <p>
                  Founded in Ontario, SkySpray Ag was born out of a passion for both agriculture and technology. We saw how drone technology was transforming farms across the globe — and knew it was time to bring that capability closer to home.
                </p>
                <p>
                  Our team combines hands-on agricultural experience with certified drone operations. We understand the land because we've worked it. And we understand the technology because we've invested years mastering it.
                </p>
                <p>
                  As a local Ontario startup, we're nimble, responsive, and deeply committed to the farming community. We're not a faceless corporation — we're your neighbours, and we're here to help your operation thrive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section data-testid="about-values" className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm tracking-wide uppercase font-medium text-[#1B4332] mb-3">What Drives Us</p>
            <h2
              className="text-4xl sm:text-5xl tracking-tight font-bold text-[#0A0E0B]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {values.map((v, i) => (
              <div
                key={v.title}
                data-testid={`value-card-${i}`}
                className="bg-white border border-[#D3D7D4] rounded-2xl p-8 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D8F3DC] flex items-center justify-center mb-5">
                  <v.icon className="w-6 h-6 text-[#1B4332]" />
                </div>
                <h3
                  className="text-xl font-semibold text-[#0A0E0B] mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {v.title}
                </h3>
                <p className="text-[#4A5D53] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
