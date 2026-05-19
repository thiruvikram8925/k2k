/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Waves, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-[#00050d] pt-16 pb-16 overflow-hidden border-t border-white/5 subtle-grid">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-12">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex flex-col gap-4 mb-10 group">
              <span className="text-xl font-display uppercase font-semibold tracking-[0.3em] text-white">
                KADAL <span className="text-white/40 italic">TO</span> KADAAI
              </span>
            </Link>
            <p className="text-white/30 text-[10px] font-mono leading-loose uppercase tracking-widest mb-10 max-w-xs">
              From Ocean Waves to Your Kitchen Flames. Delivering the morning's freshest hauls directly to your kitchen.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 border border-white/10 rounded-sm flex items-center justify-center text-white/30 hover:border-white/40 hover:text-white transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] mb-10 text-white">EXPLORE</h4>
            <ul className="space-y-4">
              <li><Link to="/marketplace" className="text-white/30 hover:text-accent transition-colors text-[10px] font-mono uppercase tracking-widest">TODAY'S CATCH</Link></li>
              <li><Link to="/process" className="text-white/30 hover:text-accent transition-colors text-[10px] font-mono uppercase tracking-widest">FRESHNESS PROCESS</Link></li>
              <li><Link to="/about" className="text-white/30 hover:text-accent transition-colors text-[10px] font-mono uppercase tracking-widest">ABOUT US</Link></li>
              <li><Link to="/order" className="text-white/30 hover:text-accent transition-colors text-[10px] font-mono uppercase tracking-widest">ORDER NOW</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] mb-10 text-white">CONTACT</h4>
            <ul className="space-y-6">
              <li className="flex flex-col gap-2">
                <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">PHONE</span>
                <span className="text-[10px] font-mono text-white/60 uppercase tracking-widest">+91 98765 43210</span>
              </li>
              <li className="flex flex-col gap-2">
                <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">EMAIL</span>
                <span className="text-[10px] font-mono text-white/60 uppercase tracking-widest">FRESH@KADALKADAAI.COM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] mb-10 text-white">NEWSLETTER</h4>
            <p className="text-white/30 text-[10px] font-mono leading-relaxed uppercase tracking-widest mb-8">Subscribe to receive alerts for specialty catches.</p>
            <div className="relative transform-gpu">
              <input 
                type="email" 
                placeholder="ENTER EMAIL..." 
                className="w-full bg-white/5 border border-white/10 rounded-sm py-4 px-5 text-[10px] font-mono uppercase tracking-widest focus:border-white outline-hidden transition-all placeholder:text-white/10"
              />
              <button className="absolute right-2 top-2 bottom-2 px-5 bg-white text-black font-bold text-[9px] font-mono uppercase tracking-widest rounded-sm hover:invert transition-all">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex flex-col gap-2">
            <p className="text-white/10 text-[8px] font-mono uppercase tracking-widest">
              © 2024 KADAL TO KADAAI MARKETPLACE. ALL RIGHTS RESERVED.
            </p>
          </div>
          <div className="flex gap-10 text-[9px] font-mono font-bold tracking-[0.3em] text-white/10 uppercase">
             <a href="#" className="hover:text-white transition-colors">Privacy_Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms_of_Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
