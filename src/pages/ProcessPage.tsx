/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Process from '../components/Process';

export default function ProcessPage() {
  return (
    <div className="pt-32 min-h-screen relative z-10">
      <Process />
      
      {/* Extra detailed info for a full page feel */}
      <section className="py-32 px-8 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="badge-gradient w-fit px-3 py-1 rounded-sm text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-12">
            Quality Assurance
          </div>
          <h3 className="text-5xl font-display font-medium mb-16 uppercase tracking-tight text-white leading-none">THE INDUSTRY <span className="text-white/30 italic">STANDARD.</span></h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 transform-gpu">
            <div className="bg-white/[0.02] border border-white/5 p-12 transition-colors hover:bg-white/[0.04]">
              <h4 className="text-accent font-mono text-[11px] font-bold mb-6 uppercase tracking-widest leading-none">SUSTAINABLE PRACTICES</h4>
              <p className="text-[11px] text-white/30 font-mono uppercase tracking-widest leading-loose">We exclusively partner with small-scale artisanal fishermen using traditional methods. Zero by-catch target. Marine ecosystem preservation is at the core of our sourcing engine.</p>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-12 transition-colors hover:bg-white/[0.04]">
              <h4 className="text-accent font-mono text-[11px] font-bold mb-6 uppercase tracking-widest leading-none">TRANSPARENCY & TRUST</h4>
              <p className="text-[11px] text-white/30 font-mono uppercase tracking-widest leading-loose">Dynamic QR integration on every yield. Scan for real-time origin data: vessel ID, captain bio, landing coordinates, and cold-chain logs from the second of catch.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
