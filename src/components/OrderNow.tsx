/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Anchor } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OrderNow() {
  return (
    <section className="py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10 bg-white/[0.02] border border-white/5 p-16 md:p-32 rounded-sm text-center transform-gpu">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex justify-center mb-12"
          >
            <div className="w-16 h-16 rounded-sm bg-accent/5 border border-accent/20 flex items-center justify-center relative overflow-hidden group">
               <div className="absolute inset-0 bg-accent/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
               <Anchor className="text-accent w-6 h-6 relative z-10 group-hover:text-black transition-colors" />
            </div>
          </motion.div>

          <div className="badge-gradient w-fit mx-auto px-4 py-1 rounded-sm text-[10px] font-mono font-medium uppercase tracking-[0.4em] mb-10">
            Ready for Delivery
          </div>

          <h2 className="text-[clamp(1.5rem,5vw,4.5rem)] font-sans font-light leading-snug tracking-[0.3em] mb-8 text-white/50 uppercase max-w-4xl mx-auto">
            From Ocean Waves to<br/>
            Your Kitchen Flames.
          </h2>

          <p className="text-white/30 mb-16 max-w-lg mx-auto text-sm font-mono uppercase tracking-widest leading-relaxed">
            Straight from the net, ready for your kadaai. Secured delivery across the heart of Kochi, Chennai, and the legendary South Indian coastline.
          </p>

          <div className="flex flex-col items-center gap-8">
             <Link to="/marketplace" className="px-16 py-6 bg-white text-black text-xs font-mono font-bold uppercase tracking-[0.3em] hover:invert transition-all transform active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.05)]">
                ORDER TODAY'S HAUL
             </Link>
             <div className="flex items-center gap-6 text-white/10 text-[9px] font-mono font-medium uppercase tracking-[0.3em]">
               <span className="flex items-center gap-2 tracking-tighter hover:text-white transition-colors cursor-default">FAST DELIVERY: <span className="text-emerald-400">OPTIMAL</span></span>
               <div className="w-px h-3 bg-white/10" />
               <span className="flex items-center gap-2 tracking-tighter hover:text-white transition-colors cursor-default">QUALITY CHECK: <span className="text-emerald-400">STABLE</span></span>
            </div>
          </div>
      </div>
    </section>
  );
}
