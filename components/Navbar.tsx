'use client';

import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">
      <div className="container-custom flex items-center justify-between py-5">
        <a href="#home" className="text-slate-900 text-xl font-bold tracking-tight">
          Sky Satellite Upgrade LLC
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <a href="#home" className="hover:text-slate-900">Home</a>
          <a href="/about" className="hover:text-slate-900">About</a>
          <a href="/services" className="hover:text-slate-900">Services</a>
          <a href="#industries" className="hover:text-slate-900">Industries</a>
          <a href="#blog" className="hover:text-slate-900">Blog</a>
          <a href="/contact" className="hover:text-slate-900">Contact</a>
        </nav>

        <div className="flex items-center gap-3">
          <a href="/contact" className="hidden md:inline-flex btn-primary text-sm">Get Started</a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-slate-300 hover:text-slate-900 md:hidden"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Toggle mobile menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6">
              <path d="M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white/95 shadow-sm">
          <div className="container-custom flex flex-col gap-4 py-4 text-sm text-slate-700">
            <a href="#home" className="block rounded-xl px-4 py-3 hover:bg-slate-100">Home</a>
            <a href="/about" className="block rounded-xl px-4 py-3 hover:bg-slate-100">About</a>
            <a href="/services" className="block rounded-xl px-4 py-3 hover:bg-slate-100">Services</a>
            <a href="#industries" className="block rounded-xl px-4 py-3 hover:bg-slate-100">Industries</a>
            <a href="#blog" className="block rounded-xl px-4 py-3 hover:bg-slate-100">Blog</a>
            <a href="/contact" className="block rounded-xl px-4 py-3 hover:bg-slate-100">Contact</a>
            <a href="/contact" className="btn-primary mx-4 text-center">Get Started</a>
          </div>
        </div>
      )}
    </header>
  );
}
