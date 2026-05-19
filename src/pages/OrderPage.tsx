/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingCart, CheckCircle2, ChevronRight, MapPin, Phone, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function OrderPage() {
  const { cart, subtotal } = useCart();
  const [step, setStep] = useState(1);
  const deliveryCharge = 150; // Premium logistics fee
  const total = subtotal + deliveryCharge;

  return (
    <div className="pt-32 pb-32 px-8 min-h-screen max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col lg:flex-row gap-1 transform-gpu">
        {/* Left Side: Form/Progress */}
        <div className="flex-1 bg-white/[0.02] border border-white/5 p-8 md:p-16">
          <div className="flex items-center gap-4 mb-20">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-sm flex items-center justify-center text-[10px] font-mono font-bold border ${
                  step >= s ? "bg-white text-black border-white" : "border-white/10 text-white/20"
                }`}>
                  {step > s ? <CheckCircle2 size={14} /> : `0${s}`}
                </div>
                {s < 3 && <div className={`w-16 h-[1px] ${step > s ? "bg-accent" : "bg-white/5"}`} />}
              </div>
            ))}
          </div>

          <div>
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="badge-gradient w-fit px-3 py-1 rounded-sm text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-6">
                  Delivery Configuration
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-medium mb-12 tracking-tight uppercase text-white">DELIVERY <span className="text-white/30 italic">DETAILS.</span></h2>
                
                <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[9px] uppercase tracking-[0.4em] font-mono font-bold text-accent">RECIPIENT_NAME</label>
                      <input type="text" required placeholder="JOHN DOE..." className="w-full bg-white/5 border border-white/10 rounded-sm p-4 text-[10px] font-mono uppercase tracking-widest focus:border-accent outline-hidden transition-all placeholder:text-white/5" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[9px] uppercase tracking-[0.4em] font-mono font-bold text-accent">CONTACT_STATION</label>
                      <input type="tel" required placeholder="+91 98765 43210" className="w-full bg-white/5 border border-white/10 rounded-sm p-4 text-[10px] font-mono uppercase tracking-widest focus:border-accent outline-hidden transition-all placeholder:text-white/5" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[9px] uppercase tracking-[0.4em] font-mono font-bold text-accent">DELIVERY_ADDRESS</label>
                    <textarea required placeholder="STREET, AREA, LANDMARK..." className="w-full bg-white/5 border border-white/10 rounded-sm p-4 h-32 text-[10px] font-mono uppercase tracking-widest focus:border-accent outline-hidden transition-all resize-none placeholder:text-white/5"></textarea>
                  </div>
                  <button type="submit" disabled={cart.length === 0} className="w-full py-5 bg-white text-black font-mono font-bold text-[11px] uppercase tracking-[0.3em] hover:invert transition-all transform active:scale-95 disabled:opacity-10 shadow-[0_20px_50px_rgba(255,255,255,0.05)]">
                    {cart.length === 0 ? "MANIFEST EMPTY" : "CONTINUE TO PAYMENT"}
                  </button>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="badge-gradient w-fit px-3 py-1 rounded-sm text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-6">
                  Transaction Security
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-medium mb-12 tracking-tight uppercase text-white">SECURE <span className="text-white/30 italic">GATEWAY.</span></h2>
                
                <div className="space-y-2">
                  {['Digital Banking / Card', 'UPI Instant Settlement', 'Standard Harbor Credit'].map((method) => (
                    <div key={method} className="p-6 bg-white/[0.02] border border-white/5 rounded-sm flex items-center justify-between cursor-pointer hover:border-accent/40 transition-all group">
                      <div className="flex items-center gap-6">
                        <CreditCard className="text-accent w-5 h-5" />
                        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-white/60 group-hover:text-white">{method}</span>
                      </div>
                      <div className="w-4 h-4 rounded-full border border-white/10 group-hover:bg-accent transition-all" />
                    </div>
                  ))}
                  
                  <div className="pt-12 flex flex-col gap-6">
                    <button onClick={() => setStep(3)} className="w-full py-5 bg-accent text-black font-mono font-bold text-[11px] uppercase tracking-[0.3em] hover:bg-white transition-all transform active:scale-95">
                      PLACE ACQUISITION ORDER
                    </button>
                    <button onClick={() => setStep(1)} className="text-white/20 text-[9px] font-mono font-bold uppercase tracking-[0.4em] hover:text-white transition-colors text-center">
                      Revise Data
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20 border border-dashed border-white/5">
                <div className="w-20 h-20 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center mx-auto mb-10">
                  <CheckCircle2 className="text-accent w-8 h-8" />
                </div>
                <h2 className="text-4xl md:text-6xl font-display font-medium mb-6 tracking-tight uppercase text-white leading-none">ORDER <span className="text-white/30 italic">CAUGHT.</span></h2>
                <p className="text-white/30 max-w-sm mx-auto mb-12 text-[10px] font-mono uppercase tracking-widest leading-loose">Manifest transmitted to fleet dispatch. Monitoring of cold-chain initiated. SMS coordinates sent to station.</p>
                <div className="flex flex-col gap-4 max-w-xs mx-auto">
                   <button className="w-full py-4 bg-white/5 border border-white/10 text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">TRACK_FLEET_RT</button>
                   <a href="/" className="text-accent font-mono text-[9px] font-bold uppercase tracking-[0.4em] mt-4 hover:underline">Signal_Return_Home</a>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Side: Order Summary */}
        <div className="w-full lg:w-[450px] bg-white/[0.04] border border-white/5 p-8 md:p-12">
          <div className="sticky top-40">
            <h3 className="text-xs font-mono font-bold mb-10 uppercase tracking-[0.4em] border-b border-white/5 pb-6 text-white/40">Order Summary</h3>
            
            <div className="space-y-1 mb-12 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4 p-4 bg-black/20 border border-white/5">
                  <div className="w-16 h-20 rounded-sm overflow-hidden shrink-0 border border-white/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[8px] font-mono text-accent mb-1 block uppercase tracking-widest">ID_{item.id}</span>
                      <h4 className="font-display font-medium text-xs text-white/80">{item.name}</h4>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-display text-sm">{item.price}</span>
                      <span className="text-[9px] font-mono text-white/20">QTY: {item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
              {cart.length === 0 && (
                <div className="text-center py-20 text-white/10 font-mono text-[10px] uppercase tracking-widest italic border border-dashed border-white/5">
                  NO ASSETS DETECTED
                </div>
              )}
            </div>

            <div className="space-y-4 pt-10 border-t border-white/5">
              <div className="flex justify-between text-[10px] font-mono text-white/20 uppercase tracking-widest">
                <span>Core Value</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono text-white/20 uppercase tracking-widest">
                <span>Logistics Fee</span>
                <span>₹{deliveryCharge.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-2xl font-display font-medium text-white pt-6 border-t border-white/5 leading-none">
                <span>FINAL DUE</span>
                <span className="text-accent underline decoration-white/10 underline-offset-8 font-mono tracking-tighter">₹{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-16 p-6 bg-accent/5 border border-accent/10 rounded-sm flex items-center gap-6">
              <div className="bg-accent/10 p-3 rounded-sm">
                 <ShoppingCart size={16} className="text-accent" />
              </div>
              <p className="text-[9px] text-white/30 uppercase font-mono tracking-widest leading-loose italic">"90-minute hyper-local cold-chain deployment protocol active."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
