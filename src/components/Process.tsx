/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Anchor, ShieldCheck, Droplets, ThermometerSnowflake, PackageCheck, Truck } from 'lucide-react';

const steps = [
  {
    title: 'Fresh Catch',
    desc: 'Our local fisherman set sail at 4AM to bring you the finest catch directly from the deep blue.',
    icon: Anchor,
    image: '/src/assets/images/process_fishing_boat_1778987072246.png',
  },
  {
    title: 'Quality Check',
    desc: 'Every single piece is inspected for freshness, texture, and oceanic health standards.',
    icon: ShieldCheck,
    image: '/src/assets/images/process_quality_check_1778987088241.png',
  },
  {
    title: 'Hygienic Cleaning',
    desc: 'Washed with purified water and handled with 100% hygienic protocols in our stainless-steel facility.',
    icon: Droplets,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Cold Storage',
    desc: 'Maintained at strict sub-zero temperatures to preserve that sea-to-plate authenticity.',
    icon: ThermometerSnowflake,
    image: '/src/assets/images/cold_storage_fish_1778995081069.png',
  },
  {
    title: 'Safe Packaging',
    desc: 'Eco-friendly vacuum sealing ensures zero contamination and 100% locked-in freshness.',
    icon: PackageCheck,
    image: '/src/assets/images/process_packaging_1778987106172.png',
  },
  {
    title: 'Doorstep Delivery',
    desc: 'Our express fleet ensures your catch reaches your kitchen within hours of leaving the sea.',
    icon: Truck,
    image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2070&auto=format&fit=crop',
  }
];

export default function Process() {
  return (
    <section id="process" className="py-32 relative overflow-hidden subtle-grid">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-24">
          <div className="badge-gradient w-fit px-3 py-1 rounded-sm text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-8">
            Coastal Traditions
          </div>
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-5xl md:text-8xl font-display font-medium tracking-tight uppercase text-white leading-none mb-10"
          >
            BORN FROM <span className="text-accent italic font-stylish">THE KADAL.</span>
          </motion.h2>
          <p className="text-white/30 max-w-xl text-[11px] font-mono uppercase tracking-[0.2em] leading-loose italic">
            A legacy of salt and scales. From the deep-water currents of Kochi to the fire of your South Indian kitchen—purity is our only protocol.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="bg-[#00050d] p-8 group transition-colors hover:bg-white/[0.02]"
            >
              <div className="relative mb-10 overflow-hidden aspect-video bg-black/40 border border-white/5">
                <img 
                  src={step.image} 
                  alt={step.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-0 right-0 p-4">
                  <span className="text-[8px] font-mono text-white/20 tracking-tighter">STEP 0{idx + 1}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 flex items-center justify-center border border-white/10 rounded-sm bg-white/5 group-hover:border-accent group-hover:text-accent transition-colors">
                  <step.icon size={14} />
                </div>
                <h3 className="text-sm font-display font-medium uppercase tracking-widest text-white group-hover:text-accent transition-colors">{step.title}</h3>
              </div>
              <p className="text-[10px] text-white/20 font-mono uppercase tracking-widest leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Floating Trust Indicators */}
        <div className="mt-24 p-12 border border-white/5 bg-white/[0.01] flex flex-wrap items-center justify-between gap-12">
           {['100% HYGIENIC', 'ZERO PRESERVATIVES', 'DAILY CATCH', 'SUSTAINABLE FISHING'].map((item) => (
             <div key={item} className="flex items-center gap-4 group cursor-default">
                <div className="w-1.5 h-1.5 rounded-full bg-accent group-hover:bg-white transition-colors animate-pulse" />
                <span className="text-[9px] font-mono font-bold tracking-[0.4em] text-white/30 group-hover:text-white transition-colors">{item}</span>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
