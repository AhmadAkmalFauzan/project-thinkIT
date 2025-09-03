// Footer.jsx
import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <section id="footer" className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
        {/* Brand + Tagline */}
        <div>
          <h2 className="text-xl font-bold text-white">thinkIT</h2>
          <p className="mt-2 text-sm text-gray-400">
            Solusi digital modern untuk website impianmu. Profesional, cepat,
            dan terpercaya ✨
          </p>
        </div>

        {/* Kontak */}
        <div>
          <h3 className="text-sm font-semibold text-white">Kontak Kami</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              Email: <span className="text-gray-300">info@thinkit.com</span>
            </li>
            <li>
              Telepon: <span className="text-gray-300">+62 812 3456 7890</span>
            </li>
          </ul>
        </div>

        {/* Sosial Media */}
        <div className="flex md:justify-end items-start md:items-center gap-6">
          <motion.a
            href="#"
            whileHover={{ scale: 1.2 }}
            className="text-gray-400 hover:text-pink-500 transition-colors"
          >
            <FaInstagram className="h-7 w-7" />
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.2 }}
            className="text-gray-400 hover:text-green-500 transition-colors"
          >
            <FaWhatsapp className="h-7 w-7" />
          </motion.a>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} thinkIT. Semua hak cipta dilindungi.
      </div>
    </section>
  );
};

export default Footer;
