/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';

import { Link } from 'react-router-dom';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[60vh] min-h-[500px] w-full overflow-hidden flex items-center justify-center">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/src/assets/images/kerala_fishing_boat_sunrise_1779119497997.png" 
          alt="South Indian Coastal Sunrise" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-ocean-deep/90 via-transparent to-ocean-deep opacity-80" />
      </motion.div>

      {/* Subtle Data Rail */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-8 z-20">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">Coordinates</span>
          <span className="text-xs font-mono text-white/40 italic">9.9312° N, 76.2673° E</span>
        </div>
        <div className="h-px w-12 bg-white/10" />
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">Source Type</span>
          <span className="text-xs font-mono text-white/40 italic">Direct Coastal</span>
        </div>
      </div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-20 w-full max-w-7xl px-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 py-10"
      >
        <div className="flex flex-col items-start text-left">
           <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex flex-col items-start"
           >
              <h1 className="text-[28px] font-sans font-light leading-tight tracking-[0.2em] mb-8 text-white uppercase max-w-2xl">
                From Ocean Waves to<br/>
                Your Kitchen Flames.
              </h1>
              <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-sm font-normal mb-6">
                From the deep Arabian tides to the sacred ritual of your banana leaf. We bring you the 4 AM catch—untouched, untainted, and pulsating with life.
              </p>

              <div className="flex flex-wrap gap-5">
                <Link to="/marketplace" className="px-10 py-5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-sm hover:invert transition-all transform active:scale-95">
                  Today's Catch
                </Link>
                <Link to="/process" className="px-10 py-5 glass text-white text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-white/5 transition-all border border-white/5">
                  Our Tradition
                </Link>
              </div>
           </motion.div>
        </div>

        {/* Hero Decorative Image Side */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          className="hidden lg:flex items-center justify-center select-none pointer-events-none"
        >
          <div className="relative group">
            <div className="absolute -inset-8 bg-ocean-aqua/10 blur-[100px] rounded-full opacity-50 group-hover:opacity-75 transition-opacity duration-1000" />
            <img 
              src="/src/assets/images/kadal_logo_custom.png.jpeg" 
              alt="KADAL 2 KADAAI Signature Logo" 
              className="relative w-full max-w-[350px] h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] brightness-110"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <ArrowDown className="text-ocean-aqua w-8 h-8" />
      </motion.div>
    </section>
  );
}
