import { useState } from "react";

const LAST_UPDATED = "April 2025";
const COMPANY_NAME = "Wigman";
const CONTACT_EMAIL = "support@wigman.com";
const WHATSAPP_NUMBER = "+1 (234) 567-890";

const sections = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of Terms",
    content: `By accessing or placing an order through ${COMPANY_NAME}, you confirm that you are at least 18 years of age, have read and understood these Terms & Conditions, and agree to be legally bound by them. If you do not agree, please discontinue use of our services immediately.

These terms apply to all visitors, customers, and anyone who accesses or uses our services, whether through our website, social media channels, or direct communication.`,
  },
  {
    id: "products",
    number: "02",
    title: "Products & Availability",
    content: `All products listed by ${COMPANY_NAME} are subject to availability. We reserve the right to discontinue any product at any time without notice. Product images are for illustrative purposes and may slightly differ from the actual item in terms of colour, texture, or style due to photography lighting and screen display variations.

We take great care to ensure all product descriptions are accurate. However, we do not warrant that descriptions or other content are error-free. In the event of a pricing or description error, we reserve the right to cancel the affected order and issue a full refund.`,
  },
  {
    id: "orders",
    number: "03",
    title: "Orders & Payment",
    content: `Order confirmation is sent via WhatsApp or email after receipt of your request. An order is only considered accepted once payment has been confirmed. We reserve the right to refuse or cancel any order at our discretion.

Accepted payment methods include mobile money, bank transfer, and cash on delivery (where available). All prices are listed in the currency displayed and are inclusive of applicable taxes unless stated otherwise. ${COMPANY_NAME} is not responsible for any additional charges imposed by your bank or mobile network provider.`,
  },
  {
    id: "shipping",
    number: "04",
    title: "Shipping & Delivery",
    content: `Delivery timelines are estimates and not guaranteed. ${COMPANY_NAME} will make every effort to fulfil orders within the stated timeframe, but external factors such as courier delays, public holidays, or force majeure events may affect delivery.

Risk of loss and title for items pass to you upon delivery. If a package is lost in transit, we will work with the courier to investigate but cannot guarantee replacement or refund unless negligence on our part is established. Customers are responsible for providing accurate delivery addresses.`,
  },
  {
    id: "returns",
    number: "05",
    title: "Returns & Exchanges",
    content: `Due to the personal and hygienic nature of hair products, we do not accept returns on wigs that have been worn, styled, or removed from their original packaging, unless the item is defective or damaged upon arrival.

Exchange or refund requests must be made within 48 hours of receiving your order, with photographic evidence of the issue provided. Approved returns must be sent back in original, unused condition within 7 days. Shipping costs for returns are borne by the customer unless the return is due to our error.`,
  },
  {
    id: "intellectual-property",
    number: "06",
    title: "Intellectual Property",
    content: `All content on ${COMPANY_NAME} platforms — including product photos, branding, graphics, text, and videos — is the exclusive property of ${COMPANY_NAME} or its content suppliers and is protected under applicable intellectual property laws.

You may not reproduce, distribute, modify, or create derivative works from any of our content without written permission. Unauthorised use may result in legal action. Customer-submitted photos or reviews may be used for promotional purposes with your implicit consent upon submission.`,
  },
  {
    id: "liability",
    number: "07",
    title: "Limitation of Liability",
    content: `${COMPANY_NAME} shall not be held liable for any indirect, incidental, special, or consequential damages arising from the use or inability to use our products or services. Our total liability to you for any claim shall not exceed the purchase price of the item in question.

We do not guarantee that our platforms are free from errors, viruses, or other harmful components. You are responsible for maintaining appropriate security on your devices. We are not liable for losses resulting from unauthorised access to your account.`,
  },
  {
    id: "privacy",
    number: "08",
    title: "Privacy Policy",
    content: `${COMPANY_NAME} collects personal information — including your name, phone number, email, and delivery address — solely for the purpose of processing and fulfilling your orders and communicating with you about your purchases.

We do not sell, rent, or share your personal data with third parties for marketing purposes. Your data is stored securely and retained only for as long as necessary to fulfil our legal and business obligations. You have the right to request access to, correction of, or deletion of your personal data by contacting us directly.`,
  },
  {
    id: "conduct",
    number: "09",
    title: "Customer Conduct",
    content: `We are committed to maintaining a respectful and positive experience for all our customers and staff. We reserve the right to refuse service to anyone who engages in abusive, threatening, or fraudulent behaviour.

Chargebacks raised fraudulently or without first contacting us to resolve the issue may result in permanent suspension of your account and referral to appropriate authorities. We encourage all customers to reach out to us directly should any issue arise — we are always willing to help.`,
  },
  {
    id: "changes",
    number: "10",
    title: "Changes to These Terms",
    content: `${COMPANY_NAME} reserves the right to modify these Terms & Conditions at any time. Updates will be reflected on this page with a revised effective date. Continued use of our services after any changes constitutes your acceptance of the new terms.

We recommend reviewing this page periodically. For significant changes, we will endeavour to notify active customers via email or WhatsApp.`,
  },
];

export default function Terms() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const toggle = (id: string) => {
    setActiveSection(activeSection === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 py-20 px-4 relative overflow-hidden">
        {/* Decorative rose accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-400/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-400/5 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative">
          <span className="inline-block text-rose-400 text-xs font-semibold tracking-widest uppercase mb-3">Legal</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Terms & Policies
          </h1>
          <p className="text-neutral-400 text-base max-w-xl leading-relaxed">
            Please read these terms carefully before using our services. They outline your rights, our responsibilities, and how we work together.
          </p>
          <div className="mt-6 flex items-center gap-2 text-neutral-500 text-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-rose-400/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Last updated: {LAST_UPDATED}
          </div>
        </div>
      </section>

      {/* Quick Nav */}
      <section className="bg-white border-b border-neutral-100 py-5 px-4 overflow-x-auto">
        <div className="max-w-4xl mx-auto flex gap-2 flex-nowrap min-w-0">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                const el = document.getElementById(s.id);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600 hover:bg-rose-50 hover:text-rose-400 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              {s.number} {s.title}
            </button>
          ))}
        </div>
      </section>

      {/* Intro Note */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-2">
        <div className="bg-rose-50 border border-rose-100 rounded-2xl px-6 py-5 flex gap-4 items-start">
          <div className="text-rose-400 mt-0.5 flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 110 20A10 10 0 0112 2z" />
            </svg>
          </div>
          <p className="text-neutral-600 text-sm leading-relaxed">
            These Terms & Conditions govern your use of {COMPANY_NAME} and all purchases made through our platform. By placing an order, you confirm your agreement to these terms. For questions, contact us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-rose-400 font-medium hover:underline">{CONTACT_EMAIL}</a> or{" "}
            <span className="text-rose-400 font-medium">{WHATSAPP_NUMBER}</span>.
          </p>
        </div>
      </section>

      {/* Sections */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-3">
        {sections.map((section) => {
          const isOpen = activeSection === section.id;
          return (
            <div
              key={section.id}
              id={section.id}
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? "border-rose-200 shadow-md shadow-rose-100/50"
                  : "border-neutral-100 hover:border-neutral-200 hover:shadow-sm"
              }`}
            >
              <button
                onClick={() => toggle(section.id)}
                className="w-full flex items-center gap-5 px-6 py-5 text-left cursor-pointer group"
              >
                {/* Number */}
                <span className={`text-xs font-bold tracking-widest flex-shrink-0 transition-colors duration-200 ${isOpen ? "text-rose-400" : "text-neutral-300 group-hover:text-rose-300"}`}>
                  {section.number}
                </span>

                {/* Title */}
                <span className={`flex-1 font-semibold text-base transition-colors duration-200 ${isOpen ? "text-neutral-900" : "text-neutral-700 group-hover:text-neutral-900"}`}>
                  {section.title}
                </span>

                {/* Chevron */}
                <span className={`flex-shrink-0 text-neutral-300 transition-all duration-300 ${isOpen ? "rotate-180 text-rose-400" : "group-hover:text-neutral-400"}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>

              {/* Content */}
              <div className={`transition-all duration-300 overflow-hidden ${isOpen ? "max-h-[600px]" : "max-h-0"}`}>
                <div className="px-6 pb-6 border-t border-neutral-50">
                  <div className="pt-4 space-y-3">
                    {section.content.split("\n\n").map((para, i) => (
                      <p key={i} className="text-neutral-500 text-sm leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {/* Footer strip */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16 pt-4">
        <div className="bg-neutral-900 rounded-2xl px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-semibold text-base">{COMPANY_NAME}</p>
            <p className="text-neutral-400 text-sm mt-1">Questions about our policies? We're happy to help.</p>
          </div>
          
        </div>
      </section>
    </div>
  );
}