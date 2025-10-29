import React from "react";
import { Building2, Phone, Mail, MapPin } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b1c2a] text-white">
      
      <div className="w-full max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
    
        <div>
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="ROSSI Inmobiliaria"
              className="h-8 w-auto object-contain"
            />
            <span className="text-lg font-extrabold tracking-wide">
              ROSSI <span className="font-semibold">INMOBILIARIA</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Más de 20 años conectando personas con sus hogares ideales.
            Experiencia, confianza y profesionalismo en cada operación.
          </p>
        </div>

  
        <div>
          <h4 className="text-white font-semibold mb-4">Navegación</h4>
          <ul className="space-y-3 text-white/80">
            <li><a className="hover:text-white" href="#ventas">Ventas</a></li>
            <li><a className="hover:text-white" href="#alquileres">Alquileres</a></li>
            <li><a className="hover:text-white" href="#emprendimientos">Emprendimientos</a></li>
            <li><a className="hover:text-white" href="#construccion">En Construcción</a></li>
            <li><a className="hover:text-white" href="#somos">Somos Nosotros</a></li>
          </ul>
        </div>

      
        <div>
          <h4 className="text-white font-semibold mb-4">Contacto</h4>
          <ul className="space-y-3 text-white/80">
            <li className="flex items-center gap-2">
              <Phone size={18} className="text-[#C51632]" />
              +54 11 4571-5050
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-[#C51632]" />
              info@rossiinmobiliaria.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={18} className="text-[#C51632]" />
              Av. Salvador María del Carril 2550, C1419GZR Cdad. Autónoma de Buenos Aires
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Copyright */}
      <div className="w-full max-w-7xl mx-auto px-6 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} ROSSI INMOBILIARIA. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
