/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MarketplacePage from './pages/Marketplace';
import ProcessPage from './pages/ProcessPage';
import AboutPage from './pages/AboutPage';
import OrderPage from './pages/OrderPage';
import OrderNow from './components/OrderNow';
import Footer from './components/Footer';
import Cart from './components/Cart';
import UnderwaterBackground from './components/UnderwaterBackground';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

import { CartProvider, useCart } from './context/CartContext';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <main className="min-h-screen relative overflow-x-hidden">
          <UnderwaterBackground />

          <Navbar />
          
          <div className="relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/marketplace" element={<MarketplacePage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/order" element={<OrderPage />} />
            </Routes>
            
            <Footer />
          </div>

          <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
          
          {/* Floating Action Button */}
          <CartFAB onOpen={() => setIsCartOpen(true)} />
        </main>
      </Router>
    </CartProvider>
  );
}

function CartFAB({ onOpen }: { onOpen: () => void }) {
  const { cart } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <button 
      onClick={onOpen}
      className="fixed bottom-8 right-8 z-[60] group flex items-center gap-1"
    >
      <div className="bg-white text-black p-4 rounded-sm shadow-2xl group-hover:invert transition-all transform active:scale-95 flex items-center gap-4 border border-white/10">
         <div className="relative">
           <ShoppingCartIcon className="w-5 h-5" />
           {totalItems > 0 && (
             <span className="absolute -top-3 -right-3 bg-accent text-black text-[9px] font-mono font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white ring-2 ring-black/20">
               {totalItems}
             </span>
           )}
         </div>
         <span className="font-mono font-bold text-[10px] uppercase tracking-[0.2em] hidden md:block">ACQUISITION_LIST</span>
      </div>
    </button>
  );
}

function ShoppingCartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="21" r="1"/>
      <circle cx="19" cy="21" r="1"/>
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
    </svg>
  );
}

