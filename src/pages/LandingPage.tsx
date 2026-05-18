import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Zap, Shield, Globe } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/30">
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 glass sticky top-0 z-50">
        <div className="text-xl font-semibold tracking-tight">SaaS Kit</div>
        <nav className="flex items-center gap-6 text-sm font-medium text-white/70">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <Link to="/docs" className="hover:text-white transition-colors">Docs</Link>
          <Link to="/login" className="hover:text-white transition-colors">Log In</Link>
          <Link to="/register" className="bg-white text-black px-4 py-2 rounded-full hover:bg-white/90 transition-colors">
            Get Started
          </Link>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-gradient-to-br from-white to-white/40 bg-clip-text text-transparent">
            Build Faster.<br />Scale Infinite.
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto">
            The premium boilerplate for modern SaaS applications. Built with React, Vite, Tailwind v4, and Supabase.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/register" className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-white/90 transition-colors flex items-center gap-2">
              Start Building <ChevronRight size={18} />
            </Link>
            <Link to="/docs" className="px-6 py-3 rounded-full font-medium border border-white/10 hover:bg-white/5 transition-colors">
              View Documentation
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-6 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Powered by Vite and React 18+ for instant feedback." },
              { icon: Shield, title: "Secure by Default", desc: "Built-in auth and RLS powered by Supabase." },
              { icon: Globe, title: "Edge Ready", desc: "Deploy anywhere. Fully typed and future-proof." }
            ].map((f, i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-4">
                  <f.icon size={20} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-white/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 px-6 max-w-5xl mx-auto border-t border-white/10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Simple Pricing</h2>
            <p className="text-white/60">Start for free, upgrade when you need.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Hobby */}
            <div className="p-8 rounded-3xl border border-white/10 bg-black flex flex-col">
              <h3 className="text-xl font-medium mb-2">Hobby</h3>
              <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-white/50 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-white/70">
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-white/40"/> Community Support</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-white/40"/> 1 Project</li>
              </ul>
              <Link to="/register" className="block text-center py-3 rounded-full border border-white/20 hover:bg-white/5 transition-colors">Get Started</Link>
            </div>
            {/* Pro */}
            <div className="p-8 rounded-3xl border border-white/20 bg-white/5 flex flex-col relative">
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-white text-black text-xs font-bold px-3 py-1 rounded-full">POPULAR</div>
              <h3 className="text-xl font-medium mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-6">$29<span className="text-lg text-white/50 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-white/70">
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-white"/> Priority Support</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-white"/> Unlimited Projects</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-white"/> Analytics</li>
              </ul>
              <Link to="/register" className="block text-center py-3 rounded-full bg-white text-black hover:bg-white/90 transition-colors">Upgrade to Pro</Link>
            </div>
            {/* Enterprise */}
            <div className="p-8 rounded-3xl border border-white/10 bg-black flex flex-col">
              <h3 className="text-xl font-medium mb-2">Enterprise</h3>
              <div className="text-4xl font-bold mb-6">Custom</div>
              <ul className="space-y-4 mb-8 flex-1 text-white/70">
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-white/40"/> Dedicated Account Manager</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-white/40"/> SLA 99.99%</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-white/40"/> SSO/SAML</li>
              </ul>
              <a href="mailto:contact@example.com" className="block text-center py-3 rounded-full border border-white/20 hover:bg-white/5 transition-colors">Contact Sales</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-12 text-center text-white/40 text-sm">
        &copy; {new Date().getFullYear()} SaaS Kit. All rights reserved.
      </footer>
    </div>
  );
};

export default LandingPage;
