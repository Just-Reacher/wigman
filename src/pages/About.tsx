import type { Page } from "../App";

interface AboutProps {
  navigate: (page: Page) => void;
}

const team = [
  { name: "-------------", role: "Founder & CEO", img: "/images/17.jpeg" },
  { name: "-------------", role: "Head Stylist", img: "/images/2.jpeg" },
  { name: "-------------", role: "Customer Relations", img: "/images/3.jpeg" },
];

const values = [
  {
    icon: "🌟",
    title: "Premium Standards",
    desc: "Every Wigman piece is carefully selected and tested to meet high-quality standards before delivery.",
  },
  {
    icon: "💖",
    title: "Customer First",
    desc: "We design with real women in mind — comfort, confidence, and beauty in every style.",
  },
  {
    icon: "🌿",
    title: "Ethical Sourcing",
    desc: "We prioritize responsibly sourced materials and trusted supplier partnerships.",
  },
  {
    icon: "🤝",
    title: "Trusted Community",
    desc: "Wigman is built on trust, consistency, and long-term relationships with our customers.",
  },
];

export default function About({ navigate }: AboutProps) {
  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-br from-neutral-900 to-neutral-800 py-16 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-400/10 rounded-full translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">
            Wigman
          </span>

          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">
            About Our Brand
          </h1>

          <p className="text-neutral-400 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            A modern beauty brand dedicated to premium wigs that enhance
            confidence, style, and everyday elegance.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            <div className="relative">
              <div className="rounded-3xl overflow-hidden aspect-[4/5]">
                <img src="/images/1.jpeg" alt="About Wigman" className="w-full h-full object-cover" />
              </div>

              <div className="absolute -top-5 -left-5 w-24 h-24 bg-rose-100 rounded-2xl -z-10" />
              <div className="absolute -bottom-5 -right-5 w-32 h-32 bg-neutral-100 rounded-2xl -z-10" />
            </div>

            <div>
              <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">
                Our Identity
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2 mb-5">
                A Brand Built on <span className="text-rose-400">Confidence</span>
              </h2>

              <p className="text-neutral-500 text-sm leading-relaxed mb-4">
                Wigman was established in 2023 with a clear mission — to provide
                high-quality, natural-looking wigs that are both affordable and accessible
                to women across Ghana and beyond.
              </p>

              <p className="text-neutral-500 text-sm leading-relaxed mb-4">
                What began as a small passion project has grown into a trusted beauty
                brand serving women nationwide, offering carefully curated styles for
                everyday wear, events, and professional looks.
              </p>

              <p className="text-neutral-500 text-sm leading-relaxed mb-8">
                Our focus remains simple: deliver quality, consistency, and confidence —
                one customer at a time.
              </p>

              {/* STATS */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[["2023", "Founded"], ["500+", "Customers"], ["100%", "Quality Focus"]].map(([val, label]) => (
                  <div key={label} className="bg-neutral-50 rounded-xl p-4 text-center">
                    <div className="text-xl font-bold text-rose-400">{val}</div>
                    <div className="text-xs text-neutral-500 mt-1">{label}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate("shop")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-rose-400 hover:bg-rose-500 text-white font-semibold rounded-full transition-all duration-200 cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">
              What Defines Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">
              Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-neutral-100 hover:shadow-lg transition-all duration-300 text-center">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-bold text-neutral-900 mb-2">{title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">
              Our People
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">
              Meet The Team
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {team.map(({ name, role, img }) => (
              <div key={name} className="text-center group">
                <div className="relative w-36 h-36 mx-auto mb-4 rounded-2xl overflow-hidden group-hover:ring-2 ring-rose-300 transition">
                  <img src={img} className="w-full h-full object-cover group-hover:scale-105 transition" />
                </div>
                <h3 className="font-bold text-neutral-900">{name}</h3>
                <p className="text-rose-400 text-sm">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-rose-400">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-3">
            Discover Your Signature Look
          </h3>

          <p className="text-rose-100 text-sm mb-7">
            Explore premium wigs designed for confidence and everyday elegance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate("shop")}
              className="px-8 py-3.5 bg-white text-rose-400 font-semibold rounded-full hover:bg-neutral-100 transition w-full sm:w-auto"
            >
              Shop Now
            </button>

            <button
              onClick={() => navigate("contact")}
              className="px-8 py-3.5 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition w-full sm:w-auto"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}