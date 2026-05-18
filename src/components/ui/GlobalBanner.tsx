import React from 'react';
import { Info } from 'lucide-react';

const GlobalBanner: React.FC = () => {
  return (
    <div className="bg-indigo-600/10 border-b border-indigo-500/20 text-indigo-200 px-4 py-2 text-center text-xs sm:text-sm font-medium flex items-center justify-center gap-2 z-50 relative backdrop-blur-md">
      <Info size={16} className="shrink-0 text-indigo-400" />
      <span>
        <strong className="text-indigo-300">Architecture Demo</strong> &middot; This is a scalable SaaS boilerplate. Its infrastructure can be fully adapted to the specific needs of any business.
      </span>
    </div>
  );
};

export default GlobalBanner;
