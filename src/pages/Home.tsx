/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from '../components/Hero';
import TopSelling from '../components/TopSelling';
import Catches from '../components/Catches';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Truck, Anchor } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TopSelling />
      
      {/* Short Catch Highlights */}
      <Catches />
      
      {/* Quick Process Snippet */}
      <section className="py-16 px-8 relative overflow-hidden subtle-grid">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-1 transform-gpu">
          <div className="bg-white/[0.02] border border-white/5 p-12 transition-colors hover:bg-white/[0.04]">
            <Anchor className="text-accent w-6 h-6 mb-8" />
            <h3 className="text-xl font-display font-medium mb-4 text-white">DIRECT SOURCE.</h3>
            <p className="text-white/30 text-xs font-mono uppercase tracking-widest leading-loose">Zero middlemen. Immediate harbor-to-kitchen logistics for maximum nutrient density.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-12 transition-colors hover:bg-white/[0.04]">
            <ShieldCheck className="text-accent w-6 h-6 mb-8" />
            <h3 className="text-xl font-display font-medium mb-4 text-white">LAB VERIFIED.</h3>
            <p className="text-white/30 text-xs font-mono uppercase tracking-widest leading-loose">Automated quality scanning at arrival. 24-point freshness protocol for every batch.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-12 transition-colors hover:bg-white/[0.04]">
            <Truck className="text-accent w-6 h-6 mb-8" />
            <h3 className="text-xl font-display font-medium mb-4 text-white">CLAYO-CHAIN.</h3>
            <p className="text-white/30 text-xs font-mono uppercase tracking-widest leading-loose">Sub-zero transit monitoring. Continuous temperature logging from harbor to delivery.</p>
          </div>
        </div>
        <div className="text-center mt-16">
          <Link to="/process" className="text-white/40 font-mono font-medium uppercase tracking-[0.4em] text-[10px] flex items-center justify-center gap-4 hover:text-white transition-all group">
            FULL PROTOCOL ANALYSIS <ArrowRight size={12} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </section>

      {/* CTA to Marketplace */}
      <section className="py-16 px-8 relative">
        <div className="max-w-7xl mx-auto bg-white/5 border border-white/10 p-12 md:p-24 rounded-sm flex flex-col md:flex-row items-center gap-16 overflow-hidden group">
           <div className="flex-1 relative z-10">
             <div className="badge-gradient w-fit px-3 py-1 rounded-sm text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-8">
               Freshness Window
             </div>
             <h2 className="text-4xl md:text-7xl font-display font-medium mb-8 leading-none tracking-tight text-white">FROM OCEAN TO <span className="text-white/40 italic">KADAAI.</span></h2>
             <p className="text-white/40 max-w-sm mb-12 text-sm leading-relaxed uppercase font-mono tracking-wider">Access the morning's premium haul. Locally sourced and quality verified for the ultimate coastal dining experience.</p>
             <div className="flex flex-wrap gap-4">
               <Link to="/marketplace" className="px-12 py-5 bg-white text-black font-bold uppercase tracking-widest text-[11px] hover:invert transition-all transform active:scale-95">
                 ACCESS MARKETPLACE
               </Link>
               <Link to="/order" className="px-12 py-5 bg-transparent border border-white/10 text-white font-bold uppercase tracking-widest text-[11px] hover:bg-white/5 transition-all">
                 QUICK CHECKOUT
               </Link>
             </div>
           </div>
           <div className="flex-1 relative">
             <div className="absolute inset-0 bg-accent/10 blur-[100px] rounded-full scale-150 animate-atmosphere" />
             <motion.img 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8 }}
               src="/src/assets/images/fresh_prawns_ice_1778987143465.png" 
               className="w-full max-w-md mx-auto group-hover:scale-105 transition-transform duration-1000 grayscale-[0.2]"
             />
           </div>
        </div>
      </section>
    </div>
  );
}
