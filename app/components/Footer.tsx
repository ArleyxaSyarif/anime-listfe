'use client'

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#0a0a0a] border-t border-gray-100 dark:border-red-950/20 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-7 h-7 bg-red-600 flex items-center justify-center rounded-sm rotate-3">
                <span className="text-white font-black text-lg italic">A</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white uppercase italic">
                Anime<span className="text-red-600">List</span>
              </span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              Platform database anime dan manga terbesar untuk para penggemar di seluruh dunia. Lacak, temukan, dan bagikan daftar tontonanmu.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-5">
              {['Twitter', 'Discord', 'Instagram'].map((social) => (
                <a key={social} href="#" className="text-gray-400 hover:text-red-600 transition-colors text-xs font-bold uppercase tracking-widest">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-900 dark:text-white mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Anime Search', 'Manga Search', 'Top Anime', 'Seasonal'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-900 dark:text-white mb-6">Community</h4>
            <ul className="space-y-4">
              {['Forums', 'Clubs', 'Discord', 'Events'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-900 dark:text-white mb-6">Help</h4>
            <ul className="space-y-4">
              {['About', 'Support', 'Terms', 'Privacy'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 dark:border-gray-900 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 tracking-wider text-center md:text-left">
            © {currentYear} ANIMELIST. ALL RIGHTS RESERVED. <br className="md:hidden" />
            <span className="hidden md:inline mx-2">•</span> MADE FOR ANIME LOVERS.
          </p>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">Servers Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}