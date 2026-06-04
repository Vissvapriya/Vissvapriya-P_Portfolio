import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { data } from "../data";

const links = ["About", "Skills", "Experience", "Projects", "Achievements", "Certifications", "Contact"];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scroll = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled
        ? "bg-white/95 backdrop-blur-md shadow-md shadow-slate-200/80"
        : "bg-white/80 backdrop-blur-sm"
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="gradient-text font-black text-2xl tracking-tight">
          VP<span className="text-slate-800">.</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l}>
              <button onClick={() => scroll(l)}
                className="nav-link text-slate-500 hover:text-indigo-600 text-sm font-medium transition-colors cursor-pointer">
                {l}
              </button>
            </li>
          ))}
        </ul>

        {/* Resume download */}
        <a href={data.resumeFile} download
          className="hidden md:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-indigo-200">
          <Download size={14} /> Resume
        </a>

        <button className="md:hidden text-slate-600" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 pb-5 pt-2">
          {links.map((l) => (
            <button key={l} onClick={() => scroll(l)}
              className="block w-full text-left text-slate-600 hover:text-indigo-600 py-3 border-b border-slate-50 text-sm font-medium transition-colors">
              {l}
            </button>
          ))}
          <a href={data.resumeFile} download
            className="mt-4 flex items-center justify-center gap-2 bg-indigo-600 text-white text-sm font-semibold px-4 py-2.5 rounded-full">
            <Download size={14} /> Download Resume
          </a>
        </div>
      )}
    </nav>
  );
}
