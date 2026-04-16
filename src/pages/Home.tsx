import type { Page } from "../App";

interface HomeProps {
  navigate: (page: Page) => void;
}

const products = [
  {
    id: 1,
    name: "Sleek Straight Black",
    image: "/images/2.jpeg",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Honey Blonde Curls",
    image: "/images/3.jpeg",
    badge: "New Arrival",
  },
  {
    id: 3,
    name: "Classic Dark Bob",
    image: "/images/4.jpeg",
    badge: "Popular",
  },
  {
    id: 4,
    name: "Ombre Wave Luxe",
    image: "/images/5.jpeg",
    badge: "Limited",
  },
];

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "Premium Quality Hair",
    desc: "Sourced from the finest materials. Each wig is carefully crafted to look and feel incredibly natural.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Affordable Prices",
    desc: "Luxury doesn't have to break the bank. Enjoy competitive prices without compromising on quality.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Fast Delivery",
    desc: "Get your wig delivered right to your doorstep. Nationwide shipping with real-time tracking.",
  },
];

const galleryImages = [
  { src: "/images/6.jpeg", alt: "Customer 1" },
  { src: "/images/7.jpeg", alt: "Customer 2" },
  { src: "/images/8.jpeg", alt: "Customer 3" },
  { src: "/images/9.jpeg", alt: "Customer 4" },
];

export default function Home({ navigate }: HomeProps) {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/1.jpeg')" }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/75 via-neutral-900/50 to-transparent" />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <span className="inline-block bg-rose-400/20 border border-rose-400/40 text-rose-300 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-5 backdrop-blur-sm">
              ✦ Premium Wig Collection
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
              Luxury Wigs for{" "}
              <span className="text-rose-400">Every Woman</span>
            </h1>
            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed mb-8">
              Discover our handcrafted collection of premium wigs — designed to
              give you confidence, beauty, and style every single day.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("shop")}
                className="px-7 py-3.5 bg-rose-400 hover:bg-rose-500 text-white font-semibold rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-rose-400/30 hover:-translate-y-0.5 cursor-pointer"
              >
                Shop Now 
              </button>
              <button
                onClick={() => navigate("gallery")}
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/30 backdrop-blur-sm transition-all duration-200 cursor-pointer"
              >
                View Gallery
              </button>
            </div>
            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-5 mt-10">
              {["500+ Happy Customers", "Free Returns", "Authentic Quality"].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-neutral-300 text-sm">
                  <span className="text-rose-400">✓</span>
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">
              Our Collection
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">
              Featured Products
            </h2>
            <p className="text-neutral-500 mt-3 max-w-md mx-auto text-sm">
              Hand-picked styles loved by women everywhere. Find your perfect match.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl border border-neutral-100 hover:shadow-xl hover:shadow-neutral-200/60 transition-all duration-300 overflow-hidden cursor-pointer hover:-translate-y-1"
                onClick={() => navigate("shop")}
              >
                <div className="relative overflow-hidden aspect-[3/4] bg-neutral-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-rose-400 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {product.badge}
                  </span>
                  <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/10 transition-colors duration-300" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-neutral-800 text-sm group-hover:text-rose-400 transition-colors duration-200">
                    {product.name}
                  </h3>
                  <p className="text-neutral-400 text-xs mt-1">Human Hair Wig</p>
                </div>
              </div>
            ))}
          </div>

          {/* View More */}
          <div className="text-center mt-10">
            <button
              onClick={() => navigate("shop")}
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-rose-400 text-rose-400 font-semibold rounded-full hover:bg-rose-400 hover:text-white transition-all duration-200 cursor-pointer"
            >
              View All Products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────────── */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">
              Why Wigman?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">
              Why Choose Us
            </h2>
            <p className="text-neutral-500 mt-3 max-w-md mx-auto text-sm">
              We're committed to delivering quality, value, and an experience that keeps you coming back.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-8 text-center border border-neutral-100 hover:border-rose-200 hover:shadow-lg hover:shadow-rose-50 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-rose-50 group-hover:bg-rose-400 flex items-center justify-center mx-auto mb-5 transition-colors duration-300 text-rose-400 group-hover:text-white">
                  {icon}
                </div>
                <h3 className="font-bold text-neutral-900 text-lg mb-3">{title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT PREVIEW ────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Side */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden aspect-[4/5]">
                <img
                  src="/images/10.jpeg"
                  alt="About Wigman"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-5 -right-5 sm:bottom-6 sm:right-6 bg-white rounded-2xl shadow-xl p-4 max-w-[160px]">
                <div className="text-3xl font-bold text-rose-400">100+</div>
                <div className="text-xs text-neutral-500 mt-0.5">Happy Customers & Counting</div>
              </div>
            </div>

            {/* Text Side */}
            <div>
              <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2 mb-5">
                Born From a Passion <br />
                <span className="text-rose-400">for Great Hair</span>
              </h2>
              <p className="text-neutral-500 leading-relaxed mb-4 text-sm">
                Wigman was founded with one simple belief, every woman deserves
                to feel beautiful and confident. We started as a small boutique
                and have grown into a trusted wig brand loved by women nationwide.
              </p>
              <p className="text-neutral-500 leading-relaxed mb-8 text-sm">
                Our wigs are carefully selected, quality-tested, and styled for
                real women living real lives. From everyday wear to special
                occasions, We have a wig for every moment.
              </p>

              <div className="flex flex-wrap gap-6 mb-8">
                {[["2+", "Years of Experience"], ["100%", "Quality Guaranteed"], ["24/7", "Customer Support"]].map(([val, label]) => (
                  <div key={label}>
                    <div className="text-2xl font-bold text-neutral-900">{val}</div>
                    <div className="text-xs text-neutral-500">{label}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate("about")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-neutral-900 hover:bg-rose-400 text-white font-semibold rounded-full transition-all duration-200 cursor-pointer"
              >
                Learn More About Us
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ──────────────────────────────────── */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">
              Real Looks
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">
              Gallery Preview
            </h2>
            <p className="text-neutral-500 mt-3 max-w-md mx-auto text-sm">
              See how our customers wear their Wigman pieces. Real women, real confidence.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer"
                onClick={() => navigate("gallery")}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-rose-400/30 transition-all duration-300 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => navigate("gallery")}
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-rose-400 text-rose-400 font-semibold rounded-full hover:bg-rose-400 hover:text-white transition-all duration-200 cursor-pointer"
            >
              View Full Gallery
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ──────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-rose-400/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-400/5 rounded-full translate-x-1/3 translate-y-1/3" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-rose-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Let's Talk
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-5">
            Have Questions? <br />
            <span className="text-rose-400">We're Here to Help.</span>
          </h2>
          <p className="text-neutral-400 text-base mb-10 max-w-lg mx-auto leading-relaxed">
            Not sure which wig is right for you? Reach out to our friendly team
            and we'll help you find your perfect style.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate("contact")}
              className="px-8 py-4 bg-rose-400 hover:bg-rose-500 text-white font-semibold rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-rose-400/30 hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
            >
              Contact Us
            </button>
            <a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-full transition-all duration-200 hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
