import { useState } from "react";
import type { Page } from "../App";

interface GalleryProps {
  navigate: (page: Page) => void;
}

const galleryItems = [
  { id: 1, src: "/images/11.jpeg", title: "Sleek & Straight", category: "Straight", desc: "Long silky straight black wig" },
  { id: 2, src: "/images/12.jpeg", title: "Curl Goals", category: "Curly", desc: "Voluminous deep brown curls" },
  { id: 3, src: "/images/13.jpeg", title: "Bob Perfection", category: "Bob", desc: "Chic short dark bob" },
  { id: 4, src: "/images/14.jpeg", title: "Blonde Bombshell", category: "Wavy", desc: "Long wavy blonde wig" },
  { id: 5, src: "/images/15.jpeg", title: "Midnight Black", category: "Straight", desc: "Jet black lace front wig" },
  { id: 6, src: "/images/16.jpeg", title: "Golden Curls", category: "Curly", desc: "Honey blonde curly wig" },
  { id: 7, src: "/images/17.jpeg", title: "Dark Bob", category: "Bob", desc: "Classic dark brown bob" },
  { id: 8, src: "/images/18.jpeg", title: "Ombre Waves", category: "Wavy", desc: "Black to auburn ombre waves" },
  { id: 8, src: "/images/20.jpeg", title: "Ombre Waves", category: "Wavy", desc: "Black to auburn ombre waves" },
];

const filters = ["All", "Straight", "Curly", "Wavy", "Bob"];

export default function Gallery({ navigate }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<null | typeof galleryItems[0]>(null);

  const filtered = activeFilter === "All"
    ? galleryItems
    : galleryItems.filter((g) => g.category === activeFilter);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-neutral-900 to-neutral-800 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">Real Looks</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">Gallery</h1>
          <p className="text-neutral-400 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Browse our lookbook and get inspired. See how Wigman transforms every style.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 bg-white border-b border-neutral-100 sticky top-16 z-40">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeFilter === f
                  ? "bg-rose-400 text-white shadow-md shadow-rose-200"
                  : "bg-neutral-100 text-neutral-600 hover:bg-rose-50 hover:text-rose-400"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer bg-neutral-200"
                onClick={() => setLightbox(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                  <p className="text-neutral-300 text-xs">{item.desc}</p>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-neutral-900/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={lightbox.src} alt={lightbox.title} className="w-full aspect-[3/4] object-cover" />
            <div className="p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-neutral-900">{lightbox.title}</h3>
                <p className="text-neutral-500 text-sm">{lightbox.desc}</p>
              </div>
              <button
                onClick={() => navigate("shop")}
                className="px-5 py-2.5 bg-rose-400 hover:bg-rose-500 text-white text-sm font-semibold rounded-full transition-colors duration-200 cursor-pointer"
              >
                Shop This
              </button>
            </div>
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-neutral-700 hover:bg-rose-400 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-16 bg-white border-t border-neutral-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-neutral-900 mb-3">Love What You See?</h3>
          <p className="text-neutral-500 text-sm mb-6">Shop our collection and find the wig that speaks to you.</p>
          <button
            onClick={() => navigate("shop")}
            className="px-8 py-3.5 bg-rose-400 hover:bg-rose-500 text-white font-semibold rounded-full transition-all duration-200 cursor-pointer"
          >
            Shop Now →
          </button>
        </div>
      </section>
    </>
  );
}
