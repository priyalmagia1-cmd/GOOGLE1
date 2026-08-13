import React from 'react';
import { Twitter, Instagram, Youtube, Linkedin, Github, Globe } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate } = useStore();

  return (
    <footer className="bg-[#202124] text-white pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Campaign Banner */}
        <div className="pb-12 border-b border-gray-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#34A853]"></span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2">
                GOOGLE GEAR DROP
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              “The latest Google gear has landed.”
            </h2>
          </div>

          <button
            onClick={() => navigate('/new-drops')}
            className="bg-white text-gray-900 hover:bg-[#1A73E8] hover:text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all shadow-md"
          >
            SHOP THE DROP →
          </button>
        </div>

        {/* Links Grid */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          {/* Column 1: SHOP */}
          <div>
            <h3 className="text-xs font-bold text-[#FBBC05] uppercase tracking-wider mb-4">
              SHOP
            </h3>
            <ul className="space-y-2.5 text-gray-300">
              <li>
                <button onClick={() => navigate('/new-drops')} className="hover:text-white transition-colors">
                  New Drops
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/category/apparel')} className="hover:text-white transition-colors">
                  Apparel
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/category/accessories')} className="hover:text-white transition-colors">
                  Accessories
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/category/bags')} className="hover:text-white transition-colors">
                  Bags
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/category/drinkware')} className="hover:text-white transition-colors">
                  Drinkware
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/category/gifts')} className="hover:text-white transition-colors">
                  Gifts
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: HELP */}
          <div>
            <h3 className="text-xs font-bold text-[#4285F4] uppercase tracking-wider mb-4">
              HELP
            </h3>
            <ul className="space-y-2.5 text-gray-300">
              <li className="hover:text-white cursor-pointer transition-colors">Contact Support</li>
              <li className="hover:text-white cursor-pointer transition-colors">Shipping & Delivery</li>
              <li className="hover:text-white cursor-pointer transition-colors">Returns & Exchange</li>
              <li className="hover:text-white cursor-pointer transition-colors">FAQs</li>
              <li className="hover:text-white cursor-pointer transition-colors">Size Guide</li>
            </ul>
          </div>

          {/* Column 3: ABOUT */}
          <div>
            <h3 className="text-xs font-bold text-[#34A853] uppercase tracking-wider mb-4">
              ABOUT
            </h3>
            <ul className="space-y-2.5 text-gray-300">
              <li className="hover:text-white cursor-pointer transition-colors">About Google Store</li>
              <li className="hover:text-white cursor-pointer transition-colors">Store Information</li>
              <li className="hover:text-white cursor-pointer transition-colors">Sustainability Commitments</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
            </ul>
          </div>

          {/* Column 4: CONNECT */}
          <div>
            <h3 className="text-xs font-bold text-[#EA4335] uppercase tracking-wider mb-4">
              CONNECT
            </h3>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Stay connected with Google Store updates & limited gear drop releases.
            </p>
            <div className="flex gap-3 text-gray-300 mb-6">
              <a href="#" className="p-2 bg-gray-800 hover:bg-[#1A73E8] hover:text-white rounded-lg transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-[#EA4335] hover:text-white rounded-lg transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-[#EA4335] hover:text-white rounded-lg transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-[#1A73E8] hover:text-white rounded-lg transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-black hover:text-white rounded-lg transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Globe className="w-3.5 h-3.5 text-gray-400" />
              <span>United States (USD $)</span>
            </div>
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="pt-8 border-t border-gray-800 text-xs text-gray-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Google LLC. All rights reserved. Google Merchandise Store Redesign.</p>
          <div className="flex gap-4">
            <span className="hover:text-gray-300 cursor-pointer">Privacy</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms</span>
            <span className="hover:text-gray-300 cursor-pointer">Sales & Refunds</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
