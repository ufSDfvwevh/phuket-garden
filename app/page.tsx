"use client";

import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar"; 
import Menu from "../components/layout/sections/Menu"; 
import Story from "../components/layout/sections/Our-story"; // المسار الدقيق لملفك

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0A0A0C] text-[#F4F4F0]">
      
      {/* 1. طبقة الفخامة (Background Effects) */}
      {/* إضاءة زمردية خافتة في الخلفية */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,76,58,0.12)_0,transparent_100%)]" />
      {/* تأثير التشويش السينمائي (Cinematic Noise) */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.03]" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} 
      />

      {/* 2. الشريط العلوي */}
      <Navbar />

      {/* 3. قسم الواجهة الرئيسية (Hero Section) */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="z-10 flex flex-col items-center gap-6"
        >
          <h1 className="font-serif text-5xl tracking-tight md:text-7xl lg:text-8xl">
            Phuket Garden
            <br />
            <span className="italic text-[#D4AF37]/80 text-3xl md:text-5xl mt-2 block">
              Cafe & Restaurant
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="max-w-xl text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base uppercase"
          >
            An exclusive tropical haven in the heart of Esenyurt
          </motion.p>

          {/* 👈 التعديل هنا: تحويل البوتون إلى رابط مرن متصل بقسم المنيو بالأسفل */}
          <motion.a
            href="#menu"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-8 border border-[#D4AF37]/30 bg-transparent px-8 py-3 text-sm tracking-widest text-[#D4AF37] transition-all hover:bg-[#D4AF37]/10 inline-block"
          >
            DISCOVER MENU
          </motion.a>
        </motion.div>
      </section>

      {/* 4. قسم القصة */}
      <Story />

      {/* 5. قسم المنيو الفعلي */}
      <Menu />
      
    </main>
  );
}