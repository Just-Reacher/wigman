import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Terms from "./components/Terms";

export type Page = "home" | "shop" | "about" | "gallery" | "contact" | "terms";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as Page;
    if (hash && ["home", "shop", "about", "gallery", "contact"].includes(hash)) {
      setCurrentPage(hash);
    }
  }, []);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home": return <Home navigate={navigate} />;
      case "shop": return <Shop navigate={navigate} />;
      case "about": return <About navigate={navigate} />;
      case "gallery": return <Gallery navigate={navigate} />;
      case "contact": return <Contact navigate={navigate} />;
      case "terms": return <Terms />;
      default: return <Home navigate={navigate} />;
    }
  };

  return (
    <div className="font-poppins min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} navigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer navigate={navigate} />
    </div>
  );
}
