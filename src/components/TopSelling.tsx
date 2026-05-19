/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function TopSelling() {
  const { addToCart } = useCart();
  const topProductIds = ['6', '12', '21', '29'];
  const topProducts = topProductIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  return (
    <section className="py-12 px-6 md:px-12 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-8 border-b border-white/5 pb-8">
          <div className="max-w-xl">
             <div className="text-accent/60 font-mono text-[10px] tracking-[0.5em] uppercase mb-4">
               Popular Demand
             </div>
             <h2 className="text-4xl md:text-6xl font-sans font-light leading-none tracking-[0.2em] text-white/70 uppercase">
               TOP <span className="text-white/20">SELLING.</span>
             </h2>
          </div>
          <Link 
            to="/marketplace" 
            className="group flex items-center gap-4 text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-white/40 hover:text-white transition-all"
          >
            VIEW FULL MARKET <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transform-gpu">
          {topProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group bg-white/[0.02] border border-white/5 p-4 rounded-sm hover:bg-white/[0.04] transition-all"
            >
              <div className="relative aspect-square overflow-hidden mb-6 bg-white/[0.03] border border-white/5">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4">
                   <div className="bg-black/80 backdrop-blur-md px-3 py-1 text-[8px] font-mono font-bold text-white/50 border border-white/10 uppercase tracking-[0.3em] flex items-center gap-2">
                     <div className="w-1 h-1 rounded-full bg-accent" />
                     {product.category}
                   </div>
                </div>
                <div className="absolute bottom-4 left-4 flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-accent font-bold tracking-widest">{product.price.split(' ')[0]}</span>
                  <span className="text-[8px] font-mono text-white/40 uppercase tracking-[0.3em]">Per Unit</span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-xs font-sans font-medium text-white/80 uppercase tracking-[0.2em]">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <div className="h-px flex-1 bg-white/5" />
                    <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">{product.freshness}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full py-4 mt-2 bg-white/[0.03] border border-white/5 text-white/40 font-mono font-bold text-[9px] tracking-[0.4em] hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 transform-gpu active:scale-95"
                >
                   <ShoppingCart size={11} className="text-accent group-hover:text-black" /> SECURE HAUL
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
