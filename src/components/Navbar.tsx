/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Marketplace', href: '/marketplace' },
    { name: 'Process', href: '/process' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-8 py-4",
      isScrolled ? "bg-ocean-deep/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between h-full">
        {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <span className="text-lg font-display uppercase font-semibold tracking-[0.2em] text-white">
              KADAL <span className="text-white/40">TO</span> KADAAI
            </span>
          </Link>

        {/* Desktop Menu & Actions */}
        <div className="flex items-center gap-10">
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.href}
                className={({ isActive }) => cn(
                  "text-[10px] uppercase tracking-[0.3em] font-mono font-medium transition-all relative group",
                  isActive 
                    ? "text-accent" 
                    : "text-white/60 hover:text-white"
                )}
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.div 
                        layoutId="nav-active"
                        className="absolute -bottom-1 left-0 w-full h-[1px] bg-accent"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
          
          <button 
            className="md:hidden p-2 text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed inset-0 top-0 left-0 w-full h-screen bg-ocean-deep z-[-1] p-12 md:hidden flex flex-col justify-center gap-8"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <NavLink 
                  key={link.name} 
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => cn(
                    "text-4xl font-display font-medium uppercase tracking-tight transition-colors",
                    isActive ? "text-accent" : "text-white/40"
                  )}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
            <Link to="/marketplace" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-5 bg-white text-black text-center font-bold uppercase tracking-widest text-xs mt-12">
              MARKETPLACE
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
