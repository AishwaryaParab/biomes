"use client";

import { Heart, Leaf, Sparkles, Stethoscope } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";

export default function Home() {
  const floatingProducts = [
    { icon: Leaf, delay: 0, duration: 3, startX: 100 },
    { icon: Heart, delay: 0.5, duration: 3.5, startX: 300 },
    { icon: Stethoscope, delay: 1, duration: 4, startX: 500 },
    { icon: Sparkles, delay: 1.5, duration: 3.2, startX: 700 },
  ];
  return (
    <div>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 flex flex-col relative overflow-hidden">
        {floatingProducts.map((product, index) => (
          <motion.div
            key={index}
            className="absolute text-[#50a8a0]/10"
            initial={{ y: -100, x: product.startX }}
            animate={{
              y: 1200,
              x: [
                product.startX,
                product.startX + 100,
                product.startX - 50,
                product.startX,
              ],
              rotate: 360,
            }}
            transition={{
              duration: product.duration,
              delay: product.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <product.icon className="w-16 h-16 md:w-24 md:h-24" />
          </motion.div>
        ))}

        <div className="flex-1 flex items-center justify-center p-4 relative z-10">
          <div className="max-w-6xl w-full">
            <div className="text-center space-y-12">
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="flex justify-center">
                  <Image
                    src="/images/biomes.jpg"
                    alt="Biomes Logo"
                    width={400}
                    height={200}
                    className="w-full max-w-2xl h-auto"
                    priority
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <div className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#1e3a4c] to-[#50a8a0] py-2">
                    <Typewriter
                      options={{
                        strings: [
                          "Launching Soon",
                          "Stay tuned for more updates",
                        ],
                        autoStart: true,
                        loop: true,
                      }}
                    />
                  </div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
                >
                  Your premium destination for sustainable products and
                  healthcare essentials. Thoughtfully curated for medical
                  professionals and conscious consumers.
                </motion.p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {[
                  {
                    icon: Heart,
                    title: "Healthcare Essentials",
                    description:
                      "Premium medical supplies and equipment for professionals",
                    delay: 0.8,
                  },
                  {
                    icon: Leaf,
                    title: "Sustainable Products",
                    description: "Eco-conscious choices for a better tomorrow",
                    delay: 1,
                  },
                  {
                    icon: Sparkles,
                    title: "Lifestyle & Wellness",
                    description:
                      "Curated products for mindful living and well-being",
                    delay: 1.2,
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: item.delay }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-14 h-14 bg-gradient-to-br from-[#50a8a0] to-[#3d8b85] rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <item.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-[#1e3a4c] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600">{item.description}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="pt-8"
              >
                <div className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#50a8a0]/10 to-[#3d8b85]/10 rounded-full border-2 border-[#50a8a0]/30">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-3 h-3 bg-[#50a8a0] rounded-full"
                  ></motion.div>
                  <span className="text-lg font-medium text-[#1e3a4c]">
                    Something Special is Brewing
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <footer className="relative z-10 bg-[#1e3a4c]/95 backdrop-blur-sm text-white py-8 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center md:text-left"
              >
                <p className="text-sm text-slate-300">
                  © 2025 Biomes. All rights reserved.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col md:flex-row gap-6 text-center md:text-right text-sm"
              >
                <div>
                  <p className="text-[#50a8a0] font-medium mb-1">Contact</p>
                  <p className="text-slate-300">+91 99870 58369</p>
                </div>
                <div>
                  <p className="text-[#50a8a0] font-medium mb-1">Address</p>
                  <p className="text-slate-300 max-w-md">
                    Ajay Deep House, 22- 2nd Floor, 240- Perin Nariman(Bazar
                    Gate) Street, Fort, Mumbai - 400001
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
