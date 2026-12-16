import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import mascotIcon from '../../assets/images/kids_robot_mascot_1797428695305.jpg';
import { NavPageId } from '../../types/platform';

interface PublicHeaderProps {
  activePage: NavPageId;
  onNavigate: (page: NavPageId) => void;
  onStartPlaying: () => void;
}

const NAV_ITEMS: { id: NavPageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'learn-python', label: 'Learn Python' },
  { id: 'coding-levels', label: 'Coding Levels' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'my-progress', label: 'My Progress' },
  { id: 'about', label: 'About' },
];

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  activePage,
  onNavigate,
  onStartPlaying,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: NavPageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#081024]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-3.5 lg:px-10">
        {/* Brand Logo: Clean Mascot Mark + "Coding for Kids" */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <img
            src={mascotIcon}
            alt="Coding for Kids robot mascot"
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-lg object-cover border border-cyan-400/40"
          />
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Coding for Kids
          </span>
        </button>

        {/* 6 Main Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'text-cyan-300 border-cyan-400'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-500'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartPlaying}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-emerald-400 px-4 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            Play Python
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-700 p-2 text-slate-200 hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0D1630] px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`rounded-lg px-3 py-2 text-left text-sm font-medium ${
                  activePage === item.id
                    ? 'bg-cyan-500/15 text-cyan-300'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartPlaying();
              }}
              className="mt-2 w-full rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-300"
            >
              Play Python
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
