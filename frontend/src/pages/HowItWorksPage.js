import { Link } from "react-router-dom";
import { MessageSquare, ClipboardCheck, Plane, BarChart3, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Contact & Consultation",
    desc: "Reach out to us with your needs. We'll discuss your operation, goals, and which drone services will deliver the best results for your farm.",
  },
  {
    icon: ClipboardCheck,
    number: "02",
    title: "Field Assessment",
    desc: "We review your field details — acreage, crop type, terrain, and any specific concerns. This helps us plan the most efficient drone operation for your situation.",
  },
  {
    icon: Plane,
    number: "03",
    title: "Drone Operation",
    desc: "Our certified pilots arrive on-site and execute the mission. Whether it's scouting, mapping, or seeding, every flight follows strict safety and accuracy protocols.",
  },
  {
    icon: BarChart3,
    number: "04",
    title: "Data Delivery & Results",
    desc: "You receive professional reports, maps, or imagery within days. We walk you through the findings and provide actionable recommendations for your next steps.",
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <p className="text-sm tracking-wide uppercase font-medium text-[#1B4332] mb-3">The Process</p>
          <h1
            className="text-5xl sm:text-6xl tracking-tight font-bold text-[#0A0E0B]"
            style={{ fontFamily: "'Outfit', sans-serif" }}
            data-testid="how-it-works-title"
          >
            How It Works
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4A5D53] max-w-2xl mx-auto leading-relaxed">
            Getting started with drone services is simple. From first contact to data delivery, here's what to expect.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section data-testid="steps-section" className="pb-24 sm:pb-32">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="space-y-0">
            {steps.map((step, i) => (
              <div key={step.number} data-testid={`step-${step.number}`} className="relative flex gap-6 sm:gap-8">
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#1B4332] flex items-center justify-center shrink-0 z-10">
                    <step.icon className="w-6 h-6 text-[#95D5B2]" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px h-full bg-[#D3D7D4] min-h-[80px]" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-14">
                  <span className="text-xs tracking-wide uppercase font-semibold text-[#95D5B2]">
                    Step {step.number}
                  </span>
                  <h3
                    className="text-2xl sm:text-3xl font-semibold text-[#0A0E0B] mt-1 mb-3"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[#4A5D53] leading-relaxed max-w-lg">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 sm:pb-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="bg-[#D8F3DC] rounded-3xl p-12 sm:p-16 text-center">
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#1B4332] mb-4"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Ready to Get Started?
            </h2>
            <p className="text-[#4A5D53] max-w-lg mx-auto mb-8 leading-relaxed">
              The first step is a quick conversation. Tell us about your farm, and we'll recommend the best service for your needs.
            </p>
            <Link
              to="/contact"
              data-testid="how-cta-contact"
              className="bg-[#1B4332] text-white rounded-full px-7 py-3.5 font-medium hover:bg-[#1B4332]/90 transition-colors inline-flex items-center gap-2"
            >
              Contact Us Today <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
