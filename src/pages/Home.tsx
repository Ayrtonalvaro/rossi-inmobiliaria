import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // 👈 Import Framer Motion
import FeaturedProperties from "../components/FeaturedProperties";
import CategoryMosaic from "../components/CategoryMosaic";

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleVerPropiedades = () => navigate("/alquileres");
  const handleContactanos = () => navigate("/contacto");

  return (
    <main className="min-h-screen bg-white overflow-hidden">
     
      <section
        className="relative h-[90vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />

  
        <motion.div
          className="relative z-10 max-w-2xl px-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9, ease: "easeOut" }}
          >
            Tu hogar ideal te <br /> está esperando
          </motion.h1>

          <motion.p
            className="mb-8 text-lg text-white/90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Más de 20 años de experiencia en el mercado inmobiliario. Encontrá la propiedad perfecta
            para vos y tu familia.
          </motion.p>

          <motion.div
            className="flex justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <motion.button
              onClick={handleVerPropiedades}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-md transition"
            >
              Ver Propiedades →
            </motion.button>

            <motion.button
              onClick={handleContactanos}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border border-white text-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition"
            >
              Contactanos
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <FeaturedProperties />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <CategoryMosaic />
      </motion.div>
    </main>
  );
};

export default Home;
