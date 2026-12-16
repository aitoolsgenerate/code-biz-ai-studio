import React from 'react';
import { PublicPageId } from '../../types/platform';

interface PublicFooterProps {
  onNavigate: (page: PublicPageId) => void;
  onOpenWorkspace: () => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({ onNavigate, onOpenWorkspace }) => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050914] text-slate-400">
      <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-display text-lg font-bold tracking-tight text-white">
              CodeBiz AI Studio
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              Learn Python, Build AI Tools, Grow Your Business. Browser-based Python coding,
              template-first marketing copy and static graphic design, and multi-currency SaaS
              course management.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Configured for Pakistan (PKR) & International (USD) teams · No paid API keys required to launch.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-200">Platform</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('features')}
                  className="hover:text-white transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWorkspace}
                  className="text-cyan-300 hover:text-cyan-200 transition-colors"
                >
                  Launch Workspace
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-200">Studios & Billing</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="hover:text-white transition-colors"
                >
                  Python Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('business-tools')}
                  className="hover:text-white transition-colors"
                >
                  AI Business Tools
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-white transition-colors"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-200">Accounts</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="hover:text-white transition-colors"
                >
                  Login
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('register')}
                  className="hover:text-white transition-colors"
                >
                  Register
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CodeBiz AI Studio. All rights reserved.</p>
          <p>Python Runtime · Static Image & Copy Studio · SaaS LMS</p>
        </div>
      </div>
    </footer>
  );
};
