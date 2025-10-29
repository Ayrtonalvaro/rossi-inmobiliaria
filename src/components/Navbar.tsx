import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[60] transition-all duration-300 ${isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200"
          : "bg-white"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="ROSSI Inmobiliaria"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop menu */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <NavLink to="/ventas" className="hover:text-blue-700 transition">
            Ventas
          </NavLink>
          <NavLink to="/alquileres" className="hover:text-blue-700 transition">
            Alquileres
          </NavLink>
          <NavLink to="/emprendimientos" className="hover:text-blue-700 transition">
            Emprendimientos
          </NavLink>
          <a href="#construccion" className="hover:text-blue-700 transition">
            En Construcción
          </a>
          <a href="#somos" className="hover:text-blue-700 transition">
            Quienes Somos
          </a>
          <a
            href="#contacto"
            className="ml-2 rounded-md bg-blue-700 text-white font-semibold px-4 py-2 hover:bg-blue-800 transition"
          >
            Contactanos
          </a>
        </nav>

        {/* Mobile toggle (hamburger icon) */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col justify-between w-6 h-5 focus:outline-none group"
          aria-label="Abrir menú"
        >
          <span
            className={`block h-[3px] bg-gray-800 rounded transition-transform duration-300 ${open ? "rotate-45 translate-y-[8px]" : ""
              }`}
          />
          <span
            className={`block h-[3px] bg-gray-800 rounded transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"
              }`}
          />
          <span
            className={`block h-[3px] bg-gray-800 rounded transition-transform duration-300 ${open ? "-rotate-45 -translate-y-[8px]" : ""
              }`}
          />
        </button>
      </div>

      {/* Mobile panel */}
      <div
        className={`md:hidden bg-white border-t overflow-hidden transition-all duration-300 ${open ? "max-h-96" : "max-h-0"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col text-gray-800">
          <NavLink to="/ventas" onClick={() => setOpen(false)} className="py-2">
            Ventas
          </NavLink>
          <NavLink to="/alquileres" onClick={() => setOpen(false)} className="py-2">
            Alquileres
          </NavLink>
          <NavLink to="/emprendimientos" onClick={() => setOpen(false)} className="py-2">
            Emprendimientos
          </NavLink>
          <a href="#construccion" onClick={() => setOpen(false)} className="py-2">
            En Construcción
          </a>
          <a href="#somos" onClick={() => setOpen(false)} className="py-2">
            Quienes Somos
          </a>
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-md bg-blue-700 text-white font-semibold px-4 py-2 hover:bg-blue-800 transition"
          >
            Contactanos
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
