import { Link } from "react-router-dom";
import { Scan, Map, Sprout, SprayCan, ArrowRight } from "lucide-react";

const IMAGES = {
  scouting: "https://images.unsplash.com/photo-1662585445239-6906fa73d9f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxjcm9wJTIwZmllbGQlMjBhZXJpYWx8ZW58MHx8fHwxNzc2MzA0NjI0fDA&ixlib=rb-4.1.0&q=85",
  mapping: "https://images.unsplash.com/photo-1700503794627-6ea640996129?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwyfHxncmVlbiUyMGNyb3BzfGVufDB8fHx8MTc3NjMwNDY0MHww&ixlib=rb-4.1.0&q=85",
  seeding: "https://images.unsplash.com/photo-1594771804886-a933bb2d609b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzOTB8MHwxfHNlYXJjaHwxfHx0cmFjdG9yJTIwZmllbGR8ZW58MHx8fHwxNzc2MzA0NjQwfDA&ixlib=rb-4.1.0&q=85",
  spraying: "https://images.unsplash.com/photo-1713952152768-5f28b8093166?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxhZ3JpY3VsdHVyZSUyMGRyb25lfGVufDB8fHx8MTc3NjMwNDYyNHww&ixlib=rb-4.1.0&q=85",
};

const services = [
  {
    icon: Scan,
    title: "Crop Scouting",
    slug: "crop-scouting",
    image: IMAGES.scouting,
    comingSoon: false,
    description: "Advanced aerial crop scouting using NDVI imaging and multispectral sensors. Detect plant stress, disease, nutrient deficiencies, and pest pressure across your entire field — in a single flight.",
    features: [
      "NDVI and multispectral plant health imaging",
      "Early stress and disease detection",
      "Nutrient deficiency mapping",
      "Georeferenced reports for variable-rate application",
      "Repeat scouting throughout the growing season",
    ],
  },
  {
    icon: Map,
    title: "Field Mapping",
    slug: "field-mapping",
    image: IMAGES.mapping,
    comingSoon: false,
    description: "High-resolution orthomosaic maps and 3D elevation models of your fields. Use accurate aerial data for drainage planning, tile mapping, boundary surveys, and year-over-year comparison.",
    features: [
      "Sub-centimetre resolution orthomosaic maps",
      "3D elevation and terrain models",
      "Drainage and tile planning support",
      "Accurate acreage and boundary measurements",
      "Exportable data for farm management software",
    ],
  },
  {
    icon: Sprout,
    title: "Drone Seeding & Spreading",
    slug: "drone-seeding",
    image: IMAGES.seeding,
    comingSoon: false,
    description: "Aerial seeding and spreading for cover crops, fertilizer, and soil amendments. Ideal for wet fields, remote areas, or any terrain that's difficult to access with ground equipment.",
    features: [
      "Cover crop seeding over standing crops",
      "Granular fertilizer and lime spreading",
      "Access to wet, muddy, or hilly fields",
      "Precise, GPS-guided application patterns",
      "Faster turnaround than ground-based equipment",
    ],
  },
  {
    icon: SprayCan,
    title: "Drone Spraying Services",
    slug: "drone-spraying",
    image: IMAGES.spraying,
    comingSoon: true,
    description: "Drone pesticide and herbicide spraying is not yet fully approved in Ontario under current regulations. SkySpray Ag is actively preparing for this service and will launch as soon as regulatory approval is granted.",
    features: [
      "Precision liquid application with minimal drift",
      "Reduced chemical usage through targeted spraying",
      "Ideal for spot-treatment and hard-to-reach areas",
      "Currently pending Transport Canada and PMRA regulatory approval",
      "Be first on our waitlist when this service goes live",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <p className="text-sm tracking-wide uppercase font-medium text-[#1B4332] mb-3">Our Services</p>
          <h1
            className="text-5xl sm:text-6xl tracking-tight font-bold text-[#0A0E0B]"
            style={{ fontFamily: "'Outfit', sans-serif" }}
            data-testid="services-page-title"
          >
            Drone Solutions for Every Field
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4A5D53] max-w-2xl mx-auto leading-relaxed">
            From scouting to seeding, we provide the aerial intelligence and efficiency Ontario farmers need to stay competitive.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="pb-24 sm:pb-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-20">
          {services.map((service, i) => (
            <div
              key={service.slug}
              data-testid={`service-detail-${service.slug}`}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                i % 2 !== 0 ? "lg:direction-rtl" : ""
              }`}
            >
              <div className={`${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                <div className="relative rounded-2xl overflow-hidden aspect-[16/11]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  {service.comingSoon && (
                    <div className="absolute top-4 left-4 bg-[#D8F3DC] text-[#1B4332] text-xs font-semibold px-3 py-1.5 rounded-full tracking-wide uppercase">
                      Coming Soon
                    </div>
                  )}
                </div>
              </div>
              <div className={`${i % 2 !== 0 ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#D8F3DC] flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-[#1B4332]" />
                  </div>
                  {service.comingSoon && (
                    <span className="bg-[#D8F3DC] text-[#1B4332] text-xs font-semibold px-3 py-1 rounded-full tracking-wide uppercase">
                      Pending Regulation
                    </span>
                  )}
                </div>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-[#0A0E0B] mb-4"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {service.title}
                </h2>
                <p className="text-[#4A5D53] leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-[#4A5D53]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] mt-2 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {!service.comingSoon ? (
                  <Link
                    to="/contact"
                    data-testid={`service-cta-${service.slug}`}
                    className="bg-[#1B4332] text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-[#1B4332]/90 transition-colors inline-flex items-center gap-2"
                  >
                    Request This Service <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    disabled
                    data-testid={`service-cta-${service.slug}`}
                    className="bg-[#E5E5DF] text-[#4A5D53] rounded-full px-6 py-3 text-sm font-medium cursor-not-allowed"
                  >
                    Available Once Approved
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
