/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Grid, List as ListIcon, ShoppingCart, Heart } from 'lucide-react';
import { PRODUCTS, Product } from '../data';
import { cn } from '../lib/utils';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Products() {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'freshness' | 'price-asc' | 'price-desc'>('freshness');

  const categories = ['all', 'fish', 'shellfish', 'crustacean', 'specialty'];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return parseFloat(a.price.replace(/[^0-9.]/g, '')) - parseFloat(b.price.replace(/[^0-9.]/g, ''));
      if (sortBy === 'price-desc') return parseFloat(b.price.replace(/[^0-9.]/g, '')) - parseFloat(a.price.replace(/[^0-9.]/g, ''));
      return 0; // Default to natural order (freshness in data)
    });
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <section id="products" className="py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col gap-8">
          {/* Header & Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 border-b border-white/5 pb-12">
            <div className="max-w-xl">
              <div className="badge-gradient w-fit px-3 py-1 rounded-sm text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-4">
                Global Inventory
              </div>
              <h2 className="text-6xl font-display font-medium leading-none tracking-tight mb-6">THE FISH <span className="text-white/40 italic">MARKET.</span></h2>
              <p className="text-white/40 text-sm max-w-sm leading-relaxed">Direct catalog of the morning's freshest catches. Verified quality, cold-chain guaranteed.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 flex-1 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="ID OR NAME SEARCH..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-4 pl-12 pr-4 bg-white/5 border border-white/10 rounded-sm text-[11px] font-mono uppercase tracking-widest focus:border-accent outline-hidden transition-all placeholder:text-white/10"
                />
              </div>
              <div className="flex gap-2">
                 <select 
                   value={sortBy}
                   onChange={(e) => setSortBy(e.target.value as any)}
                   className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm text-[10px] font-mono uppercase tracking-widest outline-hidden cursor-pointer hover:bg-white/10 text-white/60"
                 >
                   <option value="freshness">SORT: FRESHNESS</option>
                   <option value="price-asc">COST: ASCENDING</option>
                   <option value="price-desc">COST: DESCENDING</option>
                 </select>
                 <button className="bg-white/5 border border-white/10 p-4 rounded-sm hover:bg-white/10 transition-colors">
                   <SlidersHorizontal className="w-4 h-4 text-white/40" />
                 </button>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 border-b border-white/5 pb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-5 py-2 rounded-sm text-[10px] font-mono font-bold uppercase tracking-[0.2em] transition-all border",
                  activeCategory === cat 
                    ? "bg-white text-black border-white" 
                    : "bg-transparent border-white/10 text-white/30 hover:border-white/40 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 transform-gpu">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="group bg-white/[0.02] border border-white/5 p-1 relative hover:bg-white/[0.04] transition-colors"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-black/40">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-2 glass rounded-full hover:bg-accent hover:text-black transition-all text-white">
                         <Heart className="w-3 h-3" />
                       </button>
                    </div>
                    {/* Badge for Type */}
                    <div className="absolute bottom-4 left-4">
                       <span className="bg-black/60 backdrop-blur-md px-2 py-1 text-[8px] font-mono font-bold text-white/60 border border-white/10 uppercase tracking-widest">
                         {product.category}
                       </span>
                    </div>
                  </div>
                  
                  <div className="p-5 flex flex-col gap-4">
                    <div>
                      <span className="text-[9px] font-mono text-accent mb-1 block tracking-widest">CAT_ID: {product.id}</span>
                      <h3 className="text-base font-display font-medium text-white group-hover:text-accent transition-colors">{product.name}</h3>
                    </div>

                    <div className="flex items-end justify-between">
                      <span className="text-xl font-display font-medium text-white">{product.price}</span>
                      <span className="text-[9px] font-mono text-white/20 uppercase tracking-tighter">PER UNIT</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-1 pt-4 border-t border-white/5">
                      <button 
                        onClick={() => addToCart(product)}
                        className="py-3 bg-white/5 border border-white/10 text-white/60 font-mono font-bold text-[10px] tracking-widest rounded-sm hover:bg-white hover:text-black transition-all"
                      >
                         CART
                      </button>
                      <button 
                        onClick={() => {
                          addToCart(product);
                          navigate('/order');
                        }}
                        className="py-3 bg-accent text-black font-mono font-bold text-[10px] tracking-widest rounded-sm hover:bg-white transition-all shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                      >
                         BUY NOW
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredProducts.length === 0 && (
              <div className="col-span-full py-32 text-center border border-dashed border-white/10 rounded-sm">
                 <p className="text-white/20 font-mono text-xs uppercase tracking-widest italic">Inventory search returned null...</p>
                 <button 
                   onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                   className="text-accent text-[10px] font-mono font-bold uppercase tracking-[0.2em] mt-6 border border-accent/20 px-4 py-2 rounded-sm hover:bg-accent/10 transition-all"
                 >
                   Reset Search Filter
                 </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
