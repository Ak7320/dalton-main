import React from "react";
import { Outlet, useLocation, Link } from "react-router-dom";

export function PublicLayout() {
  const location = useLocation();
  const path = location.pathname;

  // Pages that provide their own premium full-bleed UI
  const fullBleedPages = ["/", "/login", "/signup"];
  const isFullBleed = fullBleedPages.includes(path);

  if (isFullBleed) {
     return <Outlet />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFA] font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-[#E5E5E5] bg-white px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="font-extrabold text-[#3155C6] uppercase tracking-widest text-lg md:text-xl">
            Dalton Prep
          </Link>
          <nav className="hidden space-x-8 md:flex">
            <Link to="/" className="font-bold text-[#6B6B6B] hover:text-[#3155C6] transition-colors">Home</Link>
            <Link to="/courses" className="font-bold text-[#6B6B6B] hover:text-[#3155C6] transition-colors">Courses</Link>
            <Link to="/pricing" className="font-bold text-[#6B6B6B] hover:text-[#3155C6] transition-colors">Pricing</Link>
          </nav>
          <div className="flex gap-4">
             <Link to="/login" className="font-bold text-[#1E1E1E] hover:text-[#3155C6] transition-colors px-4 py-2">Sign In</Link>
             <Link to="/signup" className="hidden md:flex bg-[#3155C6] text-white font-bold px-6 py-2 rounded shadow hover:bg-[#254CCA] transition-colors">Get Started</Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full mx-auto relative flex flex-col">
        <Outlet />
      </main>

      <footer className="border-t border-[#E5E5E5] bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 text-center text-[#6B6B6B] font-medium text-sm">
          &copy; {new Date().getFullYear()} Dalton Prep. Premium Diagnostic Platform. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
