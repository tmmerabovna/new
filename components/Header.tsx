import { motion } from 'motion/react';
import { ShoppingBag, Coffee, Languages } from 'lucide-react';
import { Language, CartItem } from '../types';
import { getTranslation } from '../data';

interface HeaderProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  cart: CartItem[];
  onOpenCart: () => void;
}

export default function Header({ currentLang, onLangChange, cart, onOpenCart }: HeaderProps) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0c0c0d]/90 backdrop-blur-md border-b border-[#212124] py-4 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          className="flex items-center space-x-2 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          id="nav_brand_logo"
        >
          <div className="bg-[#cca353] text-[#0c0c0d] p-1.5 rounded-md flex items-center justify-center transition-transform group-hover:scale-105">
            <Coffee className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-xl tracking-wider text-white">
              {getTranslation('brandName', currentLang)}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#cca353] -mt-1 font-bold">
              {getTranslation('brandSub', currentLang)}
            </span>
          </div>
        </div>

        {/* Navigation - Centered on Desktop */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <button 
            onClick={() => handleScrollTo('shop-section')}
            className="text-gray-300 hover:text-[#cca353] transition-colors cursor-pointer"
            id="nav_btn_shop"
          >
            {getTranslation('navShop', currentLang)}
          </button>
          <button 
            onClick={() => handleScrollTo('about-section')}
            className="text-gray-300 hover:text-[#cca353] transition-colors cursor-pointer"
            id="nav_btn_about"
          >
            {getTranslation('navAbout', currentLang)}
          </button>
          <button 
            onClick={() => handleScrollTo('reviews-section')}
            className="text-gray-300 hover:text-[#cca353] transition-colors cursor-pointer"
            id="nav_btn_reviews"
          >
            {getTranslation('navReviews', currentLang)}
          </button>
          <button 
            onClick={() => handleScrollTo('consultation-section')}
            className="text-gray-300 hover:text-[#cca353] transition-colors cursor-pointer"
            id="nav_btn_cons"
          >
            {getTranslation('navConsult', currentLang)}
          </button>
        </nav>

        {/* Language selector and Cart Controls */}
        <div className="flex items-center space-x-4">
          {/* Dual Language Switcher */}
          <div className="flex items-center bg-[#18181b] border border-[#2e2e33] rounded-full p-0.5" id="lang-switcher">
            <button
              onClick={() => onLangChange('KA')}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer ${
                currentLang === 'KA'
                  ? 'bg-[#cca353] text-[#0c0c0d]'
                  : 'text-gray-400 hover:text-white'
              }`}
              id="switcher_lang_ka"
            >
              KA
            </button>
            <button
              onClick={() => onLangChange('RU')}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer ${
                currentLang === 'RU'
                  ? 'bg-[#cca353] text-[#0c0c0d]'
                  : 'text-gray-400 hover:text-white'
              }`}
              id="switcher_lang_ru"
            >
              RU
            </button>
          </div>

          {/* Quick Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative bg-[#18181b] hover:bg-[#202024] border border-[#2e2e33] p-2.5 rounded-full text-white transition-all cursor-pointer group"
            id="header_cart_trigger"
          >
            <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-105 group-hover:text-[#cca353]" />
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-[#cca353] text-[#0c0c0d] font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0c0c0d]"
                id="cart_badge_cnt"
              >
                {totalItems}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
