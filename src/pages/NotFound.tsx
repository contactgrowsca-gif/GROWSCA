import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <main className="flex min-h-[82vh] items-center justify-center px-4 pt-24 pb-16 bg-white">
      <div className="max-w-lg text-center space-y-6">
        <p className="font-display text-7xl sm:text-8xl font-extrabold text-gradient">404</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
          This Page Couldn&apos;t Be Found
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          The page you are looking for may have been moved or does not exist. Let&apos;s get you
          back to building your growth strategy.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-glow-sm hover:scale-[1.02] transition-transform"
          >
            <Home className="h-4 w-4" />
            Return to Homepage
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
};
