import React from 'react';
import { NavPageId } from '../../types/platform';

interface PublicFooterProps {
  onNavigate: (page: NavPageId) => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-slate-800 bg-[#060C1B] text-slate-400">
      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-base font-bold text-white">Coding for Kids</p>
            <p className="mt-1 text-xs text-slate-400">
              Learn Python Through Fun Interactive Games!
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-white transition-colors"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('learn-python')}
              className="hover:text-white transition-colors"
            >
              Learn Python
            </button>
            <button
              type="button"
              onClick={() => onNavigate('coding-levels')}
              className="hover:text-white transition-colors"
            >
              Coding Levels
            </button>
            <button
              type="button"
              onClick={() => onNavigate('challenges')}
              className="hover:text-white transition-colors"
            >
              Challenges
            </button>
            <button
              type="button"
              onClick={() => onNavigate('my-progress')}
              className="hover:text-white transition-colors"
            >
              My Progress
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-white transition-colors"
            >
              About
            </button>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Coding for Kids. Interactive Python Education.</p>
          <p>Browser Python Sandbox · 7 Learning Levels · Certificate Award</p>
        </div>
      </div>
    </footer>
  );
};
