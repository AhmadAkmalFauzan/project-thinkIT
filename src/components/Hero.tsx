// Hero.jsx
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white ">
      <div className="mx-auto max-w-3xl py-28 text-center px-6 ">
        <motion.h1
          className="text-4xl font-extrabold tracking-tight sm:text-5xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Jasa Pembuatan Website Profesional
        </motion.h1>
        <motion.p
          className="mt-6 text-lg text-gray-600 leading-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          thinkIT menyediakan layanan pembuatan website modern dengan harga
          terjangkau. Dari landing page elegan hingga aplikasi web kompleks yang
          siap scale-up.
        </motion.p>
        <motion.div
          className="mt-10 flex justify-center gap-x-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <a
            href="#services"
            className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-blue-400/50 transition transform hover:scale-105"
          >
            Lihat Layanan
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
