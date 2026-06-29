"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import menuData from "@/data/menu.json";

export default function Menu() {
  // تفعيل القسم الأول كافتراضي (مثال: نرجيلة أو مقبلات)
  const [activeCategory, setActiveCategory] = useState(menuData.categories[0].id);

  const currentCategory = menuData.categories.find(
    (cat) => cat.id === activeCategory
  );

  return (
    <section id="menu" className="py-32 px-6 relative bg-charcoal/30 z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* عنوان القسم */}
        <div className="text-center mb-16">
          <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-3">
            Discover
          </p>
          <h2 className="font-serif text-4xl md:text-6xl uppercase tracking-wider">
            Our Curated <span className="text-gold italic font-normal">Menu</span>
          </h2>
          <div className="h-[1px] w-20 bg-gold/30 mx-auto mt-6"></div>
        </div>

        {/* أزرار التنقل بين الأقسام */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-20 border-b border-white/5 pb-6">
          {menuData.categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className="relative py-2 px-4 text-xs md:text-sm font-sans tracking-[0.2em] uppercase transition-colors duration-300"
            >
              <span className={activeCategory === category.id ? "text-gold" : "text-oyster/50 hover:text-oyster"}>
                {category.title}
              </span>
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeMenuTab"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* عرض عناصر المنيو مع أنيميشن سلس عند التغيير */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-x-16 gap-y-10"
          >
            {currentCategory?.items.map((item, index) => (
              <div key={index} className="group flex flex-col justify-between border-b border-white/5 pb-6">
                <div className="flex justify-between items-baseline gap-4 mb-2">
                  <h3 className="font-serif text-xl tracking-wide group-hover:text-gold transition-colors duration-300">
                    {item.name}
                  </h3>
                  <div className="flex-grow border-b border-dotted border-white/10 mx-2 group-hover:border-gold/20 transition-colors duration-300"></div>
                  <span className="font-sans text-gold text-sm tracking-wider font-medium">
                    {/* سنضع سعراً افتراضياً فخماً بالعملة المحلية أو الدولار إن لم يكن بالملف */}
                    {item.price || "$25"}
                  </span>
                </div>
                <p className="text-oyster/50 text-xs md:text-sm font-sans leading-relaxed max-w-xl">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}