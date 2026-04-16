import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is it legal to use drones for agriculture in Ontario?",
    a: "Yes. Crop scouting, aerial mapping, and drone seeding are all legal activities when operated by certified pilots under Transport Canada's RPAS regulations. Drone pesticide spraying is not yet fully approved in Ontario — SkySpray Ag will offer this service once regulatory approval is granted.",
  },
  {
    q: "How accurate is drone crop scouting compared to walking the field?",
    a: "Drone scouting using NDVI and multispectral imaging can detect stress patterns invisible to the naked eye and covers hundreds of acres in a single flight. It's significantly more thorough and consistent than manual scouting, and the data is georeferenced so you know exactly where problems are.",
  },
  {
    q: "What size of farm do you service?",
    a: "We work with operations ranging from 50 to 5,000+ acres. Our pricing is per-acre, and we offer volume discounts for larger operations or seasonal contracts.",
  },
  {
    q: "How do I receive the data and reports?",
    a: "Reports are delivered digitally — typically as georeferenced PDF maps, TIFF files for GIS software, or through secure online links. We can also integrate with popular farm management platforms if needed.",
  },
  {
    q: "Do I need to be present during the drone operation?",
    a: "Not necessarily, but we recommend it for the first flight so we can walk through the process together. After that, we can coordinate access and operate independently with your permission.",
  },
  {
    q: "What weather conditions affect drone operations?",
    a: "We cannot fly in heavy rain, strong winds (over 30 km/h), or dense fog. We monitor weather closely and will reschedule if conditions aren't safe. Most flights happen in early morning or late afternoon for optimal conditions.",
  },
  {
    q: "Are you insured?",
    a: "Absolutely. SkySpray Ag carries comprehensive drone liability insurance for every operation. We're happy to provide a certificate of insurance upon request.",
  },
  {
    q: "What about drone spraying — when will it be available?",
    a: "Drone pesticide spraying is pending full regulatory approval from Transport Canada and the PMRA (Pest Management Regulatory Agency). We're actively monitoring the process and preparing our equipment and protocols. Sign up for updates on our contact page to be first in line.",
  },
  {
    q: "How soon can I get started?",
    a: "Typically within a few days of initial contact. During peak season (May–September), we recommend booking at least a week in advance to secure your preferred dates.",
  },
  {
    q: "What certifications do your pilots hold?",
    a: "All SkySpray Ag pilots hold advanced RPAS pilot certificates aligned with Transport Canada's regulations. We also maintain ongoing training in agricultural applications and safety procedures.",
  },
];

export default function FAQPage() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <p className="text-sm tracking-wide uppercase font-medium text-[#1B4332] mb-3">FAQ</p>
          <h1
            className="text-5xl sm:text-6xl tracking-tight font-bold text-[#0A0E0B]"
            style={{ fontFamily: "'Outfit', sans-serif" }}
            data-testid="faq-page-title"
          >
            Frequently Asked Questions
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4A5D53] max-w-2xl mx-auto leading-relaxed">
            Common questions about drone services, regulations, and how we work with Ontario farmers.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section data-testid="faq-section" className="pb-24 sm:pb-32">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                data-testid={`faq-item-${i}`}
                className="bg-white border border-[#D3D7D4] rounded-2xl px-6 overflow-hidden"
              >
                <AccordionTrigger
                  data-testid={`faq-trigger-${i}`}
                  className="text-left text-[#0A0E0B] font-medium py-5 hover:no-underline"
                >
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#4A5D53] leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 sm:pb-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="bg-[#1B4332] rounded-3xl p-12 sm:p-16 text-center">
            <h2
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Still Have Questions?
            </h2>
            <p className="text-white/70 max-w-lg mx-auto mb-8 leading-relaxed">
              We're happy to answer anything we haven't covered. Reach out and we'll get back to you quickly.
            </p>
            <Link
              to="/contact"
              data-testid="faq-cta-contact"
              className="bg-white text-[#1B4332] rounded-full px-7 py-3.5 font-medium hover:bg-white/90 transition-colors inline-flex items-center gap-2"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
