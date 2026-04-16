import { useState } from "react";
import type { Page } from "../App";

interface ContactProps {
  navigate: (page: Page) => void;
}

export default function Contact({ navigate: _navigate }: ContactProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const contactInfo = [
    {
      label: "Email Support",
      value: "hello@wigman.com",
    },
    {
      label: "Phone",
      value: "+1 (555) 123-4567",
    },
    {
      label: "Location",
      value: "Kumasi-Beakwai",
    },
    {
      label: "Working Hours",
      value: "Mon – Sat | 9:00 AM – 6:00 PM",
    },
  ];

  const policies = [
    [
      "Delivery Time",
      "Orders are delivered within 2–5 working days depending on location. Express delivery is available.",
    ],
    [
      "Returns & Exchanges",
      "Returns are accepted within 14 days if items are unused and in original condition.",
    ],
    [
      "Custom Orders",
      "Custom wig requests are handled via WhatsApp consultation for style and pricing.",
    ],
    [
      "Product Quality",
      "We provide both human hair and premium synthetic wigs clearly labeled per product.",
    ],
  ];

  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-br from-neutral-900 to-neutral-800 py-16 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">
            Support Center
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">
            Contact & Help
          </h1>
          <p className="text-neutral-400 mt-4 max-w-lg mx-auto text-sm">
            Get help, place orders, or request custom wigs. We respond quickly and professionally.
          </p>
        </div>
      </section>

      {/* MAIN */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-12">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2">

            <h2 className="text-2xl font-bold text-neutral-900">
              Contact Information
            </h2>

            <p className="text-sm text-neutral-500 mt-2 mb-6">
              Reach us directly or use WhatsApp for faster responses.
            </p>

            <div className="space-y-4 mb-8">
              {contactInfo.map((item) => (
                <div key={item.label} className="bg-white p-4 rounded-xl border border-neutral-100">
                  <p className="text-xs text-neutral-400 uppercase">{item.label}</p>
                  <p className="text-sm font-medium text-neutral-800 mt-1">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* WhatsApp (clean + primary CTA) */}
            <a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-5 py-3 bg-[#25D366] hover:bg-[#1fae59] text-white font-semibold rounded-xl transition-all duration-200"
            >
              <span>Chat on WhatsApp</span>
              <span className="text-xs text-white/80">Fast replies</span>
            </a>

            <p className="text-xs text-neutral-400 mt-3">
              Recommended for faster support & order updates.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-neutral-100 p-8">

            {submitted ? (
              <div className="text-center py-16">
                <div className="w-14 h-14 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                  ✓
                </div>
                <h3 className="text-xl font-bold">Request Sent</h3>
                <p className="text-sm text-neutral-500 mt-2">
                  We’ll respond shortly.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold mb-6">
                  Send a Request
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      required
                      className="p-3 rounded-xl border text-sm"
                    />

                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      required
                      className="p-3 rounded-xl border text-sm"
                    />
                  </div>

                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl border text-sm"
                  >
                    <option value="">Select Request Type</option>
                    <option value="order">Order Support</option>
                    <option value="custom">Custom Wig Request</option>
                    <option value="return">Returns & Refunds</option>
                    <option value="other">General Inquiry</option>
                  </select>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Describe your request..."
                    className="w-full p-3 rounded-xl border text-sm resize-none"
                    required
                  />

                  <button
                    type="submit"
                    className="w-full py-4 bg-rose-400 hover:bg-rose-500 text-white font-semibold rounded-xl"
                  >
                    Submit Request →
                  </button>

                  <p className="text-xs text-neutral-400 text-center">
                    For faster service, use WhatsApp instead of this form.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* POLICIES (REPLACES FAQ FEEL) */}
      <section className="py-16 bg-white border-t border-neutral-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-center mb-8">
            Support & Policies
          </h2>

          <div className="space-y-4">
            {policies.map(([q, a]) => (
              <details
                key={q}
                className="bg-neutral-50 border rounded-2xl px-6 py-4"
              >
                <summary className="font-semibold text-sm cursor-pointer list-none">
                  {q}
                </summary>
                <p className="text-sm text-neutral-500 mt-2">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}