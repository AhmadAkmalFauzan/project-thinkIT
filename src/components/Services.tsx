// Services.jsx
import { useState } from "react";
import { motion } from "framer-motion";

const services = [
  {
    id: 1,
    name: "HTML + CSS",
    description: "Website statis dengan desain modern dan responsive",
    price: "Rp 20.000",
    features: [
      "Desain Responsif",
      "Optimasi SEO Dasar",
      "1 Halaman",
      "Revisi 2x",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "HTML + CSS + PHP",
    description: "Website dinamis dengan fungsionalitas PHP",
    price: "Rp 40.000",
    features: [
      "Semua fitur paket HTML+CSS",
      "Formulir kontak",
      "Halaman admin sederhana",
      "Revisi 3x",
    ],
    popular: false,
  },
  {
    id: 3,
    name: "HTML + CSS + LARAVEL",
    description: "Aplikasi web lengkap dengan framework Laravel",
    price: "Rp 50.000",
    features: [
      "Semua fitur paket PHP",
      "Database integration",
      "Authentication system",
      "Revisi 5x",
    ],
    popular: true,
  },
];

const Services = () => {
  const [selectedService, setSelectedService] = useState(1);

  return (
    <section
      id="services"
      className="relative bg-gradient-to-b from-white to-blue-50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <motion.h2
          className="text-4xl font-extrabold tracking-tight sm:text-5xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Layanan Kami
        </motion.h2>
        <motion.p
          className="mt-4 text-lg text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Pilih paket yang sesuai dengan kebutuhan website Anda 🚀
        </motion.p>

        {/* Cards */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              onClick={() => setSelectedService(service.id)}
              className={`relative flex flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-lg transition transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer ${
                service.popular ? "ring-2 ring-blue-600 scale-105" : ""
              }`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              {service.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1 text-sm font-semibold text-white shadow-md">
                  ⭐ Paling Populer
                </span>
              )}
              <h3 className="text-2xl font-bold text-gray-900">
                {service.name}
              </h3>
              <p className="mt-3 text-sm text-gray-600">
                {service.description}
              </p>
              <p className="mt-6 text-4xl font-extrabold text-gray-900">
                {service.price}
              </p>
              <ul className="mt-6 space-y-2 text-sm text-gray-600">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <svg
                      className="h-5 w-5 text-blue-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <motion.a
                href="#contact"
                className="mt-8 block w-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-center font-semibold text-white shadow hover:shadow-blue-400/50"
                whileHover={{ scale: 1.05 }}
              >
                Pesan Sekarang
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
