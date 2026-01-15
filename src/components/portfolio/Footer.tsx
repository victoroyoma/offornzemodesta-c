import React from 'react';
import { Code2 } from 'lucide-react';
export function Footer() {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-slate-950 border-t border-slate-900 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500" />
            <span className="text-base sm:text-lg font-bold text-white">OMC</span>
          </div>

          <div className="text-slate-500 text-xs sm:text-sm text-center md:text-right">
            <p>
              &copy; {currentYear} Offornze Modesta Chinelo. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>;
}