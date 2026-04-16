import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    farm_size: "",
    service_needed: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await axios.post(`${API}/contact`, form);
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", farm_size: "", service_needed: "", message: "" });
    } catch (err) {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <p className="text-sm tracking-wide uppercase font-medium text-[#1B4332] mb-3">Contact Us</p>
          <h1
            className="text-5xl sm:text-6xl tracking-tight font-bold text-[#0A0E0B]"
            style={{ fontFamily: "'Outfit', sans-serif" }}
            data-testid="contact-page-title"
          >
            Let's Talk About Your Farm
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4A5D53] max-w-2xl mx-auto leading-relaxed">
            Tell us about your operation and the services you're interested in. We'll get back to you within 24 hours with a tailored recommendation.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-24 sm:pb-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h3
                className="text-2xl font-semibold text-[#0A0E0B] mb-6"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Get In Touch
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#D8F3DC] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#1B4332]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#0A0E0B] text-sm">Email</p>
                    <p className="text-[#4A5D53] text-sm">info@skysprayag.ca</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#D8F3DC] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#1B4332]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#0A0E0B] text-sm">Phone</p>
                    <p className="text-[#4A5D53] text-sm">1-800-SKY-SPRAY</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#D8F3DC] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#1B4332]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#0A0E0B] text-sm">Location</p>
                    <p className="text-[#4A5D53] text-sm">Ontario, Canada</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 bg-[#D8F3DC] rounded-2xl p-6">
                <h4 className="font-semibold text-[#1B4332] mb-2 text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Response Time
                </h4>
                <p className="text-[#4A5D53] text-sm leading-relaxed">
                  We typically respond within 24 hours during the growing season. For urgent field assessments, call us directly.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {success ? (
                <div data-testid="contact-success" className="bg-white border border-[#D3D7D4] rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#D8F3DC] flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-[#1B4332]" />
                  </div>
                  <h3
                    className="text-2xl font-semibold text-[#0A0E0B] mb-3"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Message Sent Successfully
                  </h3>
                  <p className="text-[#4A5D53] mb-6">
                    Thank you for reaching out. We'll review your inquiry and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    data-testid="contact-send-another"
                    className="bg-[#1B4332] text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-[#1B4332]/90 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  data-testid="contact-form"
                  className="bg-white border border-[#D3D7D4] rounded-2xl p-8 sm:p-10 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[#0A0E0B] mb-1.5">Full Name *</label>
                      <Input
                        data-testid="contact-name"
                        required
                        placeholder="John Smith"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="rounded-xl h-11 border-[#D3D7D4] bg-[#F9F9F6] focus-visible:ring-[#1B4332]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0A0E0B] mb-1.5">Email *</label>
                      <Input
                        data-testid="contact-email"
                        required
                        type="email"
                        placeholder="john@farm.ca"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="rounded-xl h-11 border-[#D3D7D4] bg-[#F9F9F6] focus-visible:ring-[#1B4332]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[#0A0E0B] mb-1.5">Phone</label>
                      <Input
                        data-testid="contact-phone"
                        placeholder="(555) 123-4567"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="rounded-xl h-11 border-[#D3D7D4] bg-[#F9F9F6] focus-visible:ring-[#1B4332]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0A0E0B] mb-1.5">Farm Size</label>
                      <Input
                        data-testid="contact-farm-size"
                        placeholder="e.g. 200 acres"
                        value={form.farm_size}
                        onChange={(e) => setForm({ ...form, farm_size: e.target.value })}
                        className="rounded-xl h-11 border-[#D3D7D4] bg-[#F9F9F6] focus-visible:ring-[#1B4332]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0A0E0B] mb-1.5">Service Needed</label>
                    <Select
                      value={form.service_needed}
                      onValueChange={(val) => setForm({ ...form, service_needed: val })}
                    >
                      <SelectTrigger data-testid="contact-service-select" className="rounded-xl h-11 border-[#D3D7D4] bg-[#F9F9F6]">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="crop-scouting">Crop Scouting</SelectItem>
                        <SelectItem value="field-mapping">Field Mapping</SelectItem>
                        <SelectItem value="drone-seeding">Drone Seeding & Spreading</SelectItem>
                        <SelectItem value="multiple">Multiple Services</SelectItem>
                        <SelectItem value="not-sure">Not Sure Yet</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0A0E0B] mb-1.5">Message</label>
                    <Textarea
                      data-testid="contact-message"
                      placeholder="Tell us about your farm and what you're looking for..."
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="rounded-xl border-[#D3D7D4] bg-[#F9F9F6] focus-visible:ring-[#1B4332]"
                    />
                  </div>

                  {error && (
                    <p data-testid="contact-error" className="text-red-600 text-sm">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="contact-submit"
                    className="w-full bg-[#1B4332] text-white rounded-full px-6 py-3.5 font-medium hover:bg-[#1B4332]/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading ? "Sending..." : (
                      <>
                        Send Message <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
