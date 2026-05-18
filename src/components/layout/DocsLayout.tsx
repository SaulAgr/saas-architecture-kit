import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Book, Shield, Zap, ArrowLeft } from 'lucide-react';

interface DocsLayoutProps {
  children: React.ReactNode;
}

const DocsLayout: React.FC<DocsLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-black flex text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col glass z-10 sticky top-0 h-screen overflow-y-auto">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="text-lg font-semibold tracking-tight">Documentation</div>
        </div>
        <div className="px-4 py-2 mt-2">
           <Link to="/" className="text-white/50 hover:text-white flex items-center gap-2 text-sm transition-colors mb-4">
             <ArrowLeft size={14} /> Back to Home
           </Link>
        </div>
        <nav className="flex-1 px-4 pb-4 space-y-6">
          <div>
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3 px-3">Getting Started</h3>
            <div className="space-y-1">
              <NavLink
                to="/docs/introduction"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <Book size={16} /> Introduction
              </NavLink>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3 px-3">Core Features</h3>
            <div className="space-y-1">
              <NavLink
                to="/docs/authentication"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <Shield size={16} /> Authentication
              </NavLink>
              <NavLink
                to="/docs/api"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <Zap size={16} /> API Reference
              </NavLink>
            </div>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-screen">
        <div className="max-w-4xl mx-auto p-10 md:p-16">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DocsLayout;
