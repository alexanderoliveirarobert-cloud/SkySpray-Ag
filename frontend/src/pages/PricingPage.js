import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";

const tiers = [
  {
    name: "Crop Scouting",
    range: "$8 - $15 / acre",
    description: "NDVI imaging, plant health analysis, and georeferenced reports to catch problems early.",
    features: [
      "Multispectral & NDVI imaging",
      "Plant health heat maps",
      "Georeferenced PDF reports",
      "Repeat scouting discounts available",
      "Recommended: 2-4 flights per season",
    ],
    popular: true,
  },
  {
    name: "Field Mapping",
    range: "$5 - $12 / acre",
    description: "High-resolution orthomosaic maps, elevation models, and field boundary data.",
    features: [
      "Sub-centimetre resolution maps",
      "3D elevation models",
      "Exportable GIS-ready data",
      "Drainage & tile planning support",
      "Volume discounts for large acreage",
    ],
    popular: false,
  },
  {
    name: "Drone Seeding",
    range: "$12 - $25 / acre",
    description: "Aerial seeding and spreading for cover crops, fertilizer, and soil amendments.",
    features: [
      "Cover crop seeding over standing crops",
      "Granular fertilizer & lime spreading",
      "GPS-guided precision patterns",
      "Access to wet or hilly terrain",
      "Minimum 20-acre projects",
    ],
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <p className="text-sm tracking-wide uppercase font-medium text-[#1B4332] mb-3">Pricing</p>
          <h1
            className="text-5xl sm:text-6xl tracking-tight font-bold text-[#0A0E0B]"
            style={{ fontFamily: "'Outfit', sans-serif" }}
            data-testid="pricing-page-title"
          >
            Transparent, Fair Pricing
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4A5D53] max-w-2xl mx-auto leading-relaxed">
            Pricing depends on acreage, service type, and field conditions. Here are our typical ranges — contact us for a precise quote.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section data-testid="pricing-cards" className="pb-24 sm:pb-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {tiers.map((tier, i) => (
              <div
                key={tier.name}
                data-testid={`pricing-card-${i}`}
                className={`relative rounded-2xl p-8 transition-shadow ${
                  tier.popular
                    ? "bg-[#1B4332] text-white shadow-lg ring-2 ring-[#1B4332]"
                    : "bg-white border border-[#D3D7D4] hover:shadow-md"
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#95D5B2] text-[#0A0E0B] text-xs font-semibold px-4 py-1 rounded-full tracking-wide uppercase">
                    Most Popular
                  </span>
                )}
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {tier.name}
                </h3>
                <p className={`text-3xl font-bold mb-4 ${tier.popular ? "text-[#95D5B2]" : "text-[#1B4332]"}`}
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {tier.range}
                </p>
                <p className={`text-sm leading-relaxed mb-6 ${tier.popular ? "text-white/70" : "text-[#4A5D53]"}`}>
                  {tier.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${tier.popular ? "text-[#95D5B2]" : "text-[#1B4332]"}`} />
                      <span className={tier.popular ? "text-white/80" : "text-[#4A5D53]"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  data-testid={`pricing-cta-${i}`}
                  className={`w-full flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors ${
                    tier.popular
                      ? "bg-white text-[#1B4332] hover:bg-white/90"
                      : "bg-[#1B4332] text-white hover:bg-[#1B4332]/90"
                  }`}
                >
                  Get a Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white border border-[#D3D7D4] rounded-2xl p-8 sm:p-12 text-center">
            <h3
              className="text-2xl font-semibold text-[#0A0E0B] mb-3"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Need a Custom Package?
            </h3>
            <p className="text-[#4A5D53] max-w-lg mx-auto mb-6 leading-relaxed">
              We offer bundled packages and seasonal contracts for larger operations. Get in touch for a tailored proposal that fits your farm's unique needs.
            </p>
            <Link
              to="/contact"
              data-testid="pricing-custom-cta"
              className="bg-[#D8F3DC] text-[#1B4332] rounded-full px-7 py-3 font-medium hover:bg-[#D8F3DC]/80 transition-colors inline-flex items-center gap-2"
            >
              Contact for Custom Pricing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
