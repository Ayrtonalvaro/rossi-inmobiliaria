import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Si el usuario scrollea más de 30px, activamos transparencia
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200"
          : "bg-white"
        }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="ROSSI Inmobiliaria"
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Navegación */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/ventas" className="hover:text-blue-700 transition">
            Ventas
          </Link>
          <Link to="/alquileres" className="hover:text-blue-700 transition">
            Alquileres
          </Link>
          <Link to="/emprendimientos" className="hover:text-blue-700 transition">
            Emprendimientos
          </Link>
          <a href="#construccion" className="hover:text-blue-700 transition">
            En Construcción
          </a>
          <a href="#somos" className="hover:text-blue-700 transition">
            Quienes Somos
          </a>
          <a
            href="#contacto"
            className="ml-6 rounded-md bg-blue-700 text-white font-semibold px-4 py-2 hover:bg-blue-800 transition"
          >
            Contactanos
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
