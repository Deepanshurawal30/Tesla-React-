import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-black text-gray-500 text-xs py-8 flex flex-col sm:flex-row gap-4 justify-center items-center tracking-wide border-t border-zinc-900">
      <span>Tesla © {new Date().getFullYear()}</span>
      <a href="#" className="hover:text-white transition">Privacy & Legal</a>
      <a href="#" className="hover:text-white transition">Vehicle Recalls</a>
      <a href="#" className="hover:text-white transition">Contact</a>
      <a href="#" className="hover:text-white transition">Careers</a>
      <a href="#" className="hover:text-white transition">News</a>
    </footer>
  );
}