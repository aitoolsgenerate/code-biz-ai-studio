import React from 'react';
import { Play, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import mascotIcon from '../../assets/images/kids_robot_mascot_1797428695305.jpg';

interface AboutPageProps {
  onStartPlaying: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onStartPlaying }) => {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-cyan-300">About Coding for Kids</p>
          <h1 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Learn Python Through Fun Interactive Games!
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Coding for Kids turns early programming lessons into playful 2D adventures. Instead of
            memorizing dry syntax rules, children write real Python commands to guide an explorer
            robot, solve puzzles, build bridges, and immediately see their code come alive on screen.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-[#0F1933] p-5">
              <Terminal className="h-5 w-5 text-cyan-300" />
              <h2 className="font-display mt-3 text-sm font-bold text-white">Real Python Syntax</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Supports functions, loops, variables, and print() statements in a syntax-highlighted
                editor.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0F1933] p-5">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              <h2 className="font-display mt-3 text-sm font-bold text-white">100% Kid-Safe</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Runs completely inside the browser sandbox with zero accounts, ads, or external API
                keys required.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0F1933] p-5">
              <Sparkles className="h-5 w-5 text-amber-300" />
              <h2 className="font-display mt-3 text-sm font-bold text-white">Guided Growth</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Seven structured levels build confidence step by step and reward completion with a
                certificate.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartPlaying}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-300"
          >
            <Play className="h-4 w-4 fill-current" />
            Start Level 1 Now
          </button>
        </div>

        <div className="flex justify-center lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0F1933] p-4 max-w-sm">
            <img
              src={mascotIcon}
              alt="Coding for Kids friendly robot explorer mascot"
              referrerPolicy="no-referrer"
              className="w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
