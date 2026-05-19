/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingCart, Star, Clock, MapPin } from 'lucide-react';
import { PRODUCTS } from '../data';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Catches() {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const highlightedCatches = PRODUCTS.filter(p => p.category === 'fish').slice(0, 4);

  return (
    <section id="catches" className="py-12 px-6 md:px-12 relative overflow-hidden subtle-grid">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-8 border-b border-white/5 pb-6">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-accent uppercase tracking-[0.4em] text-[10px] font-mono font-bold block mb-4"
            >
              Morning Arrival • 06:00 AM IST
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tight">TODAY'S <span className="text-white/30 italic">CATCH.</span></h2>
          </div>
          <p className="text-white/40 max-w-sm text-sm leading-relaxed">
            Directly from traditional Kochi fleets. Verified at the harbor, sourced for the most demanding kitchens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1 transform-gpu">
          {highlightedCatches.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="group bg-white/[0.02] border border-white/5 p-1 relative hover:bg-white/[0.04] transition-colors"
            >
              {/* Product Image */}
              <div className="aspect-[4/5] overflow-hidden relative bg-black/40">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-white text-black px-2 py-0.5 text-[8px] font-mono font-bold uppercase tracking-widest">
                    {product.freshness}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-accent">{product.category}</span>
                  <div className="flex items-center gap-1 text-white/20">
                    <Star className="w-2 h-2 fill-current" />
                    <span className="text-[10px] font-mono">4.9</span>
                  </div>
                </div>
                <h3 className="text-base font-display font-medium mb-1 group-hover:text-accent transition-colors text-white">{product.name}</h3>
                <p className="text-xl font-display font-medium text-white/50 mb-6">{product.price}</p>
                
                <div className="grid grid-cols-2 gap-1 mt-auto border-t border-white/5 pt-4">
                  <button 
                    onClick={() => navigate('/marketplace')}
                    className="py-2.5 bg-white/5 border border-white/10 text-[10px] font-mono font-bold hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                  >
                    SPECS
                  </button>
                  <button 
                    onClick={() => addToCart(product)}
                    className="py-2.5 bg-accent text-black text-[10px] font-mono font-bold hover:bg-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                  >
                    ACQUIRE
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
