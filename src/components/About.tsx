/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Map, Users, Heart, Anchor } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden subtle-grid">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Visual Side */}
          <div className="relative transform-gpu">
            <div className="grid grid-cols-2 gap-2">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="bg-white/[0.02] border border-white/5 overflow-hidden aspect-square relative group"
              >
                <img src="/src/assets/images/kerala_fishing_boat_sunrise_1779119497997.png" alt="Fish Catching" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <span className="text-[8px] font-mono font-bold text-accent uppercase tracking-[0.4em]">Ocean Capture</span>
                </div>
              </motion.div>
              <motion.div 
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 transition={{ delay: 0.1 }}
                className="bg-white/[0.02] border border-white/5 overflow-hidden aspect-[3/4] -mt-12 relative group"
              >
                <img src="/src/assets/images/south_indian_fish_market_candid_1779119560409.png" alt="Fish Market" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <span className="text-[8px] font-mono font-bold text-accent uppercase tracking-[0.4em]">Traditional Market</span>
                </div>
              </motion.div>
              <motion.div 
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 transition={{ delay: 0.2 }}
                className="bg-white/[0.02] border border-white/5 overflow-hidden aspect-[4/3] -mt-8 relative group"
              >
                <img src="/src/assets/images/south_indian_woman_cleaning_prawns_1779119579290.png" alt="Fish Cleaning" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <span className="text-[8px] font-mono font-bold text-accent uppercase tracking-[0.4em]">Hygienic Facility</span>
                </div>
              </motion.div>
              <motion.div 
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 transition={{ delay: 0.3 }}
                className="bg-white/[0.02] border border-white/5 overflow-hidden aspect-square relative group"
              >
                <img src="/src/assets/images/karimeen_on_banana_leaf_1779119529189.png" alt="Fresh Catch" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <span className="text-[8px] font-mono font-bold text-accent uppercase tracking-[0.4em]">Premium Selection</span>
                </div>
              </motion.div>
            </div>
            
            {/* Absolute Geometric Overlay */}
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t border-l border-white/20" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b border-r border-white/20" />
          </div>

          {/* Text Side */}
          <div className="flex flex-col gap-10">
            <div>
              <div className="badge-gradient w-fit px-3 py-1 rounded-sm text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-8">
                The South Indian Legacy
              </div>
              <h2 className="text-5xl md:text-8xl font-display font-medium mb-10 leading-[0.9] tracking-tight uppercase text-white">THE BLOODLINE OF <span className="text-accent italic font-stylish">THE COAST.</span></h2>
              
              <p className="text-white/30 text-sm font-mono leading-loose uppercase tracking-widest max-w-xl">
                Rooted in the tides, raised by tradition. We bridge centuries of coastal wisdom with uncompromising modern hygiene, ensuring the spirit of the south lives in every bite.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-1 border-t border-b border-white/5">
               <div className="flex flex-col gap-4 py-8 md:pr-8">
                  <div className="flex items-center gap-4">
                    <Users className="w-4 h-4 text-accent" />
                    <h4 className="text-[11px] font-mono font-bold text-white uppercase tracking-widest">LOCAL FISHERMEN</h4>
                  </div>
                  <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest leading-relaxed">Directly empowering the artisanal fleets of Kerala and Tamil Nadu coasts.</p>
               </div>
               <div className="flex flex-col gap-4 py-8 md:pl-8 border-l border-white/5">
                  <div className="flex items-center gap-4">
                    <Map className="w-4 h-4 text-accent" />
                    <h4 className="text-[11px] font-mono font-bold text-white uppercase tracking-widest">PRISTINE SOURCES</h4>
                  </div>
                  <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest leading-relaxed">Sourcing exclusively from unpolluted deep-sea zones for the purest yield.</p>
               </div>
            </div>

            <button className="w-fit flex items-center gap-6 py-6 px-12 bg-white/[0.04] border border-white/10 group transition-all hover:bg-white hover:text-black">
               <span className="font-mono font-black text-[11px] uppercase tracking-[0.4em]">FULL STORY</span>
               <Anchor className="w-4 h-4 animate-pulse group-hover:animate-none" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
