/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, X, Plus, Minus, Trash2, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredItems = cart.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-ocean-deep border-l border-white/10 z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
               <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-accent uppercase tracking-[0.3em]">Your Selection</span>
                  <h2 className="text-3xl font-display font-medium uppercase tracking-tight text-white">SHOPPING <span className="text-white/30 italic">CART.</span></h2>
               </div>
               <button onClick={onClose} className="p-3 hover:bg-white/5 border border-white/10 rounded-sm transition-colors text-white/40 hover:text-white">
                 <X size={20} />
               </button>
            </div>

            {/* Search Bar */}
            <div className="p-6 bg-white/[0.02] border-b border-white/5">
              <div className="relative">
                <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/10" />
                <input 
                  type="text" 
                  placeholder="SEARCH CART..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border border-white/10 rounded-sm py-4 pl-12 pr-4 text-[10px] font-mono uppercase tracking-widest focus:border-accent outline-hidden transition-all placeholder:text-white/5"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-1">
               {filteredItems.length > 0 ? (
                 <div className="space-y-1">
                   {filteredItems.map((item) => (
                     <motion.div 
                       layout
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       key={item.id} 
                       className="flex gap-4 p-4 bg-white/[0.02] border border-white/5 relative group hover:bg-white/[0.05] transition-colors"
                     >
                       <div className="w-16 h-20 rounded-sm overflow-hidden shrink-0 border border-white/5 bg-black/40">
                         <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-all" />
                       </div>
                       <div className="flex-1 flex flex-col justify-between">
                         <div className="flex justify-between items-start">
                           <div>
                             <span className="text-[8px] font-mono text-accent mb-1 block uppercase tracking-widest">ID_{item.id}</span>
                             <h3 className="font-display font-medium text-sm text-white">{item.name}</h3>
                           </div>
                           <button 
                             onClick={() => removeFromCart(item.id)}
                             className="text-white/10 hover:text-red-400 transition-colors"
                           >
                             <Trash2 size={12} />
                           </button>
                         </div>
                         
                         <div className="flex items-center justify-between mt-4">
                            <span className="text-white font-display text-sm">{item.price}</span>
                            <div className="flex items-center gap-4 bg-white/5 px-3 py-1 border border-white/5 rounded-sm">
                               <button 
                                 onClick={() => updateQuantity(item.id, -1)}
                                 className="text-white/20 hover:text-white transition-colors p-1"
                               >
                                 <Minus size={10} />
                               </button>
                               <span className="text-[10px] font-mono font-bold w-4 text-center">{item.quantity}</span>
                               <button 
                                 onClick={() => updateQuantity(item.id, 1)}
                                 className="text-white/20 hover:text-white transition-colors p-1"
                               >
                                 <Plus size={10} />
                               </button>
                            </div>
                         </div>
                       </div>
                     </motion.div>
                   ))}
                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-center opacity-20 py-20 border border-dashed border-white/5">
                    <WavesIcon className="w-12 h-12 mb-6" />
                    <p className="text-[10px] font-mono uppercase tracking-[0.3em]">
                      {searchQuery ? "FILTER FAILED: NO MATCHES" : "MANIFEST EMPTY: SYSTEM IDLE"}
                    </p>
                 </div>
               )}
            </div>

             <div className="p-8 bg-black/40 border-t border-white/10 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-mono text-white/20 uppercase tracking-widest">
                    <span>Base Value</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-white/20 uppercase tracking-widest">
                    <span>Logistics</span>
                    <span>VARIABLE</span>
                  </div>
                  <div className="flex items-center justify-between text-2xl font-display font-medium text-white pt-3 border-t border-white/5">
                    <span>TOTAL DUE</span>
                    <span className="text-accent underline decoration-white/10 underline-offset-8 font-mono tracking-tighter">₹{subtotal.toLocaleString()}</span>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    onClose();
                    window.location.href = '/order';
                  }}
                  disabled={filteredItems.length === 0}
                  className="w-full py-5 bg-white text-black font-mono font-bold text-[11px] uppercase tracking-[0.3em] hover:invert transition-all transform active:scale-95 disabled:opacity-20 disabled:invert-0 shadow-[0_10px_40px_rgba(255,255,255,0.05)]"
                >
                  PROCEED TO PAYMENT
                </button>
               <p className="text-[9px] text-center text-white/10 uppercase tracking-[0.2em] font-mono font-medium">
                 End-to-End Encrypted Fleet Acquisition
               </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function WavesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  );
}
