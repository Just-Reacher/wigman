import { useState } from "react";
import type { Page } from "../App";

interface ShopProps {
  navigate: (page: Page) => void;
}

interface CartItem {
  id: number;
  name: string;
  price: string;
  image: string;
  qty: number;
}

const allProducts = [
  { id: 1, name: "Sleek Straight Black", image: "/images/21.jpeg", category: "Straight", badge: "Bestseller", price: "Ghc89" },
  { id: 2, name: "Honey Blonde Curls", image: "/images/22.jpeg", category: "Curly", badge: "New", price: "Ghc110" },
  { id: 3, name: "Classic Dark Bob", image: "/images/23.jpeg", category: "Bob", badge: "Popular", price: "Ghc75" },
  { id: 4, name: "Ombre Wave Luxe", image: "/images/24.jpeg", category: "Wavy", badge: "Limited", price: "Ghc125" },
  { id: 5, name: "Natural Brown Body Wave", image: "/images/19.jpeg", category: "Wavy", badge: "", price: "Ghc98" },
  { id: 6, name: "Jet Black Lace Front", image: "/images/25.jpeg", category: "Straight", badge: "Hot", price: "Ghc145" },
  { id: 7, name: "Auburn Short Bob", image: "/images/23.jpeg", category: "Bob", badge: "", price: "Ghc80" },
  { id: 8, name: "Burgundy Deep Curls", image: "/images/24.jpeg", category: "Curly", badge: "New", price: "Ghc115" },
];

const categories = ["All", "Straight", "Curly", "Wavy", "Bob"];

const WHATSAPP_NUMBER = "1234567890"; // ← Replace with real WhatsApp number
const EMAIL_ADDRESS = "orders@wigman.com"; // ← Replace with real email

function parsePriceNum(price: string): number {
  return parseFloat(price.replace(/[^0-9.]/g, "")) || 0;
}

export default function Shop({ navigate }: ShopProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [addedId, setAddedId] = useState<number | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filtered = activeCategory === "All"
    ? allProducts
    : allProducts.filter((p) => p.category === activeCategory);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + parsePriceNum(item.price) * item.qty, 0);

  const addToCart = (product: typeof allProducts[0]) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === product.id);
      if (existing) {
        return prev.map((c) => c.id === product.id ? { ...c, qty: c.qty + 1 } : c);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const increaseQty = (id: number) => {
    setCart((prev) => prev.map((c) => c.id === id ? { ...c, qty: c.qty + 1 } : c));
  };

  const decreaseQty = (id: number) => {
    setCart((prev) => {
      const item = prev.find((c) => c.id === id);
      if (!item) return prev;
      if (item.qty <= 1) return prev.filter((c) => c.id !== id);
      return prev.map((c) => c.id === id ? { ...c, qty: c.qty - 1 } : c);
    });
  };

  const removeItem = (id: number) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const buildOrderLines = () =>
  cart.map((c) => `- ${c.name} x${c.qty} (Ghc ${parsePriceNum(c.price)} each)`).join("\n");

  const handleWhatsAppCheckout = () => {
  const lines = buildOrderLines();

  const message = `Hello Wigman, I want to order:\n\n${lines}\n\nTotal: Ghc ${totalAmount.toFixed(2)}`;

  const encoded = encodeURIComponent(message);

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`,
    "_blank"
  );
};

  const handleEmailCheckout = () => {
  const lines = buildOrderLines();

  const body = `Hello,\n\nI would like to place the following order:\n\n${lines}\n\nTotal: Ghc ${totalAmount.toFixed(2)}\n\nThank you!`;

  const subject = "Wig Order Request";

  window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

  return (
    <>
      {/* ───────────────── CART ICON (fixed) ───────────────── */}
      <button
        onClick={() => setCartOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-neutral-900 hover:bg-rose-400 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 cursor-pointer"
        aria-label="Open cart"
      >
        {/* Shopping bag SVG */}
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 10a4 4 0 01-8 0" />
        </svg>
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-rose-400 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
            {totalItems}
          </span>
        )}
      </button>

      {/* ───────────────── CART SIDEBAR OVERLAY ───────────────── */}
      {/* Backdrop */}
      <div
        onClick={() => setCartOpen(false)}
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${cartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${cartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-neutral-900">Your Cart</h2>
            {totalItems > 0 && (
              <span className="bg-rose-100 text-rose-500 text-xs font-semibold px-2 py-0.5 rounded-full">{totalItems} item{totalItems !== 1 ? "s" : ""}</span>
            )}
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer p-1 rounded-full hover:bg-neutral-100"
            aria-label="Close cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-20">
              <div className="text-6xl mb-4">🛍️</div>
              <p className="text-neutral-500 font-medium">Your cart is empty</p>
              <p className="text-neutral-400 text-sm mt-1">Add some wigs to get started!</p>
              <button
                onClick={() => setCartOpen(false)}
                className="mt-6 px-6 py-3 bg-rose-400 hover:bg-rose-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 rounded-2xl border border-neutral-100 hover:border-rose-100 hover:bg-rose-50/30 transition-all duration-200">
                {/* Image */}
                <div className="w-16 h-20 rounded-xl overflow-hidden bg-neutral-100 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-neutral-800 leading-tight truncate">{item.name}</h4>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-neutral-300 hover:text-rose-400 transition-colors flex-shrink-0 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    {/* Qty controls */}
                    <div className="flex items-center gap-1 bg-neutral-100 rounded-xl p-1">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="w-6 h-6 flex items-center justify-center text-neutral-600 hover:text-rose-400 hover:bg-white rounded-lg transition-all duration-150 cursor-pointer text-sm font-bold"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-semibold text-neutral-800">{item.qty}</span>
                      <button
                        onClick={() => increaseQty(item.id)}
                        className="w-6 h-6 flex items-center justify-center text-neutral-600 hover:text-rose-400 hover:bg-white rounded-lg transition-all duration-150 cursor-pointer text-sm font-bold"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal */}
                    <span className="text-sm font-bold text-rose-400">
                      ${(parsePriceNum(item.price) * item.qty).toFixed(2)}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400 mt-1">{item.price} each</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="border-t border-neutral-100 px-6 py-5 space-y-4 bg-white">
            {/* Total */}
            <div className="flex items-center justify-between">
              <span className="text-neutral-500 text-sm font-medium">Subtotal</span>
              <span className="text-neutral-900 text-xl font-bold">${totalAmount.toFixed(2)}</span>
            </div>
            <p className="text-neutral-400 text-xs -mt-2">Shipping & taxes calculated at checkout</p>

            {/* WhatsApp Checkout */}
            <button
              onClick={handleWhatsAppCheckout}
              className="w-full py-3.5 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-sm shadow-green-200"
            >
              {/* WhatsApp icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order via WhatsApp
            </button>

            {/* Email Checkout */}
            <button
              onClick={handleEmailCheckout}
              className="w-full py-3.5 bg-neutral-900 hover:bg-rose-400 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
            >
              {/* Email icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Order via Email
            </button>
          </div>
        )}
      </aside>

      {/* ───────────────── PAGE HERO (unchanged) ───────────────── */}
      <section className="bg-gradient-to-br from-neutral-900 to-neutral-800 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-rose-400 text-sm font-semibold tracking-widest uppercase">Browse & Shop</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">Our Collection</h1>
          <p className="text-neutral-400 mt-4 max-w-lg mx-auto text-sm">
            Explore our full range of premium wigs. Every style crafted to perfection.
          </p>
        </div>
      </section>

      {/* ───────────────── FILTER (unchanged) ───────────────── */}
      <section className="py-10 bg-white border-b border-neutral-100 sticky top-16 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-rose-400 text-white shadow-md shadow-rose-200"
                  : "bg-neutral-100 text-neutral-600 hover:bg-rose-50 hover:text-rose-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ───────────────── PRODUCT GRID (unchanged + updated add-to-cart) ───────────────── */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl border border-neutral-100 hover:shadow-xl hover:shadow-neutral-200/60 transition-all duration-300 overflow-hidden hover:-translate-y-1"
              >
                <div className="relative overflow-hidden aspect-[3/4] bg-neutral-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-rose-400 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-3">
                    <button
                      onClick={() => addToCart(product)}
                      className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        addedId === product.id
                          ? "bg-green-500 text-white"
                          : "bg-neutral-900 text-white hover:bg-rose-400"
                      }`}
                    >
                      {addedId === product.id ? "✓ Added!" : "Quick Add"}
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-neutral-800 text-sm group-hover:text-rose-400 transition-colors duration-200">
                        {product.name}
                      </h3>
                      <p className="text-neutral-400 text-xs mt-0.5">{product.category} Wig</p>
                    </div>
                    <span className="text-rose-400 font-bold text-sm">{product.price}</span>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-3 w-full py-2 rounded-xl border border-neutral-200 text-neutral-600 hover:border-rose-400 hover:text-rose-400 text-xs font-medium transition-all duration-200 cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-neutral-400">
              <div className="text-5xl mb-4">🪮</div>
              <p className="text-lg font-medium">No products in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* ───────────────── CTA (unchanged) ───────────────── */}
      <section className="py-16 bg-rose-50 border-t border-rose-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-neutral-900 mb-3">Can't find what you're looking for?</h3>
          <p className="text-neutral-500 text-sm mb-6">Reach out to us! We take custom orders and can help you find your perfect wig.</p>
          <button
            onClick={() => navigate("contact")}
            className="px-8 py-3.5 bg-rose-400 hover:bg-rose-500 text-white font-semibold rounded-full transition-all duration-200 cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </section>
    </>
  );
}