import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Coffee, Sparkles, Truck, Award, Heart, CheckCircle2, 
  MapPin, Phone, Mail, Instagram, ChevronRight 
} from 'lucide-react';

import { Language, CoffeeProduct, CartItem, GrindOption } from './types';
import { PRODUCTS, getTranslation, IMAGES } from './data';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import LeadCaptureForm from './components/LeadCaptureForm';
import ReviewList from './components/ReviewList';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('KA');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Load initially compiled cart from localStorage if any
  useEffect(() => {
    const savedCart = localStorage.getItem('shavi_coffee_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart history', e);
      }
    }
  }, []);

  const saveCartToStorage = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('shavi_coffee_cart', JSON.stringify(newCart));
  };

  const handleAddToCart = (product: CoffeeProduct, grind: GrindOption) => {
    const id = `${product.id}-${grind}`;
    const existing = cart.find((item) => item.id === id);

    let updatedCart: CartItem[];
    if (existing) {
      updatedCart = cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...cart, { id, product, quantity: 1, grind }];
    }

    saveCartToStorage(updatedCart);
    setIsCartOpen(true); // Open the drawer immediately to encourage micro-conversions!
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    const updated = cart
      .map((item) => {
        if (item.id === itemId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter((item): item is CartItem => item !== null);

    saveCartToStorage(updated);
  };

  const handleRemoveItem = (itemId: string) => {
    const updated = cart.filter((item) => item.id !== itemId);
    saveCartToStorage(updated);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0c0d] text-white selection:bg-[#cca353] selection:text-black antialiased font-sans flex flex-col justify-between">
      
      {/* 1. STICKY DUAL-LANGUAGE NAVIGATION */}
      <Header
        currentLang={currentLang}
        onLangChange={(lang) => setCurrentLang(lang)}
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. DYNAMIC HERO SECTION WITH COZY ATMOSPHERIC BACKGROUND */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 group overflow-hidden">
        {/* Background Coffee Backdrop with soft dark gradient layers */}
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.hero}
            alt="Atmospheric coffee hero rendering"
            className="w-full h-full object-cover object-center filter opacity-45 brightness-75 transition-transform duration-1000 scale-105 group-hover:scale-100"
            referrerPolicy="no-referrer"
            id="hero-background-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0d] via-[#0c0c0d]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0c0d] via-transparent to-[#0c0c0d]" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8 px-2 sm:px-6">
          
          {/* Micro tag inside hero */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 bg-[#cca353]/15 border border-[#cca353]/30 px-4 py-2 rounded-full"
            id="hero-tag-bar"
          >
            <Sparkles className="w-4 h-4 text-[#cca353]" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] font-extrabold text-[#cca353]">
              Specialty Coffee in Tbilisi
            </span>
          </motion.div>

          {/* Catchy head titles */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight leading-none text-white uppercase text-balance"
              id="hero-primary-h1"
            >
              {getTranslation('heroTitle1', currentLang)} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#cca353] via-[#ffdf96] to-[#cca353] italic">
                {getTranslation('heroTitle2', currentLang)}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-xs sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed"
              id="hero-subtitle-desc"
            >
              {getTranslation('heroSubtitle', currentLang)}
            </motion.p>
          </div>

          {/* Interactive CTA Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            id="hero-ctas"
          >
            <button
              onClick={() => scrollToSection('shop-section')}
              className="w-full sm:w-auto bg-[#cca353] hover:bg-[#b08b40] text-[#0c0c0d] font-sans font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition-all shadow-xl shadow-[#cca353]/10 hover:shadow-[#cca353]/20 cursor-pointer text-center"
              id="main-cta-order"
            >
              {getTranslation('heroCTA', currentLang)}
            </button>
            <button
              onClick={() => scrollToSection('consultation-section')}
              className="w-full sm:w-auto border border-gray-700 hover:border-gray-500 text-white font-sans font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition-all hover:bg-white/5 cursor-pointer text-center"
              id="main-cta-consult"
            >
              {getTranslation('heroLeadCTA', currentLang)}
            </button>
          </motion.div>

          {/* Quick value props list */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-10 border-t border-[#1e1e21]/60" id="hero-value-props">
            {[
              { icon: Truck, textKey: 'heroBenefits1' },
              { icon: Coffee, textKey: 'heroBenefits2' },
              { icon: Award, textKey: 'heroBenefits3' },
            ].map((prop, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
                className="flex items-center space-x-3 justify-center sm:justify-start bg-zinc-950/40 p-3 rounded-lg border border-zinc-900"
              >
                <div className="bg-[#cca353]/10 text-[#cca353] p-2 rounded-md">
                  <prop.icon className="w-4 h-4" />
                </div>
                <span className="text-xs text-gray-400 font-mono font-medium tracking-wide">
                  {getTranslation(prop.textKey, currentLang)}
                </span>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. CORE STORY / ABOUT SECTION (ხელობა და ხარისხი) */}
      <section id="about-section" className="py-20 px-4 bg-[#0a0a0c] border-t border-[#1e1e21]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Aesthetic graphics panel representing roastery craft */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
            id="story-graphic-stage"
          >
            {/* Visual framed mockup showing premium roasted coffee cup */}
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
              <img
                src={IMAGES.hero}
                alt="Finely ground gourmet coffee brewing close-up"
                className="w-full h-full object-cover filter brightness-90 saturate-[0.80]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              
              {/* Floating review count tag inside photo */}
              <div className="absolute bottom-4 left-4 bg-black/90 backdrop-blur border border-zinc-800 p-3.5 rounded-xl flex items-center space-x-3">
                <div className="bg-[#cca353]/15 text-[#cca353] p-1.5 rounded-lg font-bold text-xs uppercase tracking-widest">
                  ★ 5.0
                </div>
                <div className="flex flex-col text-[10px]">
                  <span className="text-white font-bold font-mono">Specialty Grade</span>
                  <span className="text-gray-500 uppercase">Vera district roastery</span>
                </div>
              </div>
            </div>

            {/* Behind decorative visual block */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#cca353]/25 rounded-2xl -z-10 pointer-events-none" />
          </motion.div>

          {/* Text storytelling columns */}
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#cca353]/10 border border-[#cca353]/20 px-3 py-1 rounded-full text-[#cca353]">
              <Heart className="w-4 h-4" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold">
                {getTranslation('aboutTitle', currentLang)}
              </span>
            </div>
            
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-tight">
              {currentLang === 'KA' 
                ? 'ჩვენი გზა მწვანე მარცვლიდან სრულყოფილ წვეთამდე'
                : 'От зеленого зерна до совершенного глотка'}
            </h2>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              {getTranslation('aboutText1', currentLang)}
            </p>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              {getTranslation('aboutText2', currentLang)}
            </p>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1e1e21]/80">
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#cca353] mt-0.5 shrink-0" />
                <span className="text-xs text-gray-300 font-medium leading-normal">
                  {currentLang === 'KA' ? 'თითოეული პარტიის მკაცრი ხარისხის კონტროლი' : 'Строгий каппинг каждой обжаренной партии'}
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#cca353] mt-0.5 shrink-0" />
                <span className="text-xs text-gray-300 font-medium leading-normal">
                  {currentLang === 'KA' ? 'სწრაფი 60-წუთიანი მიწოდება საბურთალოზე, ვერაზე, ვაკეში' : 'Быстрая доставка за 60 мин по Ваке, Вера, Сабуртало'}
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. COFFEE PRODUCT SCROLL LIST (კატალოგი ჩამოსქროლვით) */}
      <section id="shop-section" className="py-20 px-4 bg-[#111113] relative border-t border-b border-[#1c1c1e]">
        {/* Subtle radial light in background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(204,163,83,0.03),transparent_40%)]" />

        <div className="max-w-6xl mx-auto relative z-10">
          
          {/* Section titles */}
          <div className="text-center mb-14">
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight uppercase" id="catalog-title">
              {getTranslation('filterTitle', currentLang)}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-2 max-w-2xl mx-auto leading-relaxed" id="catalog-subtitle">
              {getTranslation('filterSubtitle', currentLang)}
            </p>
          </div>

          {/* Interactive grid with scroll-appear animations */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="products-interactive-grid">
            {PRODUCTS.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                currentLang={currentLang}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 5. USER QUESTIONNAIRE FOR RECOMMENDATION (ფორმა) */}
      <LeadCaptureForm currentLang={currentLang} />

      {/* 6. VERIFIED REVIEWS SECTION (შეფასებები) */}
      <ReviewList currentLang={currentLang} />

      {/* 7. DETAILED ORGANIC FOOTER */}
      <footer className="bg-[#070708] border-t border-[#18181b] pt-14 pb-8 px-4" id="corporate-footer">
        <div className="max-w-6xl mx-auto space-y-10">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Column 1: Brand details */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-[#cca353] text-[#0c0c0d] p-1.5 rounded-md flex items-center justify-center">
                  <Coffee className="w-5 h-5" />
                </div>
                <span className="font-sans font-extrabold text-lg tracking-wider text-white">
                  {getTranslation('brandName', currentLang)} ROASTERS
                </span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed font-sans">
                {currentLang === 'KA'
                  ? 'ესპრესოსა და ფილტრის პრემიუმ მარცვლები, მოხალული სიყვარულით თბილისში. ჩვენ ვცვლით ყავის მოხმარების კულტურას.'
                  : 'Премиальный свежеобжаренный спешелти кофе в Тбилиси. Мы бережно сохраняем уникальные черты каждого кофейного терруара.'}
              </p>
              
              {/* Social Channels */}
              <div className="flex space-x-3.5">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="bg-zinc-900 hover:bg-[#cca353] p-2 rounded-full text-zinc-400 hover:text-black transition-all cursor-pointer"
                  aria-label="Instagram Link"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Column 2: Hours/Regions */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-mono tracking-widest text-[#cca353] font-bold">
                {currentLang === 'KA' ? 'რეგიონები' : 'Доставка'}
              </h4>
              <ul className="text-xs text-gray-400 space-y-2.5 font-sans">
                <li className="flex items-center space-x-1.5">
                  <span className="text-[#cca353]">✓</span>
                  <span>Vake / ვაკე</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <span className="text-[#cca353]">✓</span>
                  <span>Saburtalo / საბურთალო</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <span className="text-[#cca353]">✓</span>
                  <span>Vera District / ვერა</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <span className="text-[#cca353]">✓</span>
                  <span>Old Tbilisi / ძველი თბილისი</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Contacts */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-mono tracking-widest text-[#cca353] font-bold">
                {getTranslation('navReviews', currentLang)}
              </h4>
              <ul className="text-xs text-gray-400 space-y-3.5 font-sans">
                <li className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#cca353] shrink-0" />
                  <span>12 Shalva Radiani St, Vera, Tbilisi, Georgia</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-[#cca353] shrink-0" />
                  <span>+995 599 448 332</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-[#cca353] shrink-0" />
                  <span>info@shavicoffee.ge</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Quality Stamp */}
            <div className="space-y-4 bg-zinc-950/70 p-4 border border-zinc-900 rounded-xl flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase font-bold text-[#cca353] block tracking-widest">
                  ROASTERY STAMP
                </span>
                <p className="text-[11px] text-zinc-500 leading-normal font-sans">
                  {currentLang === 'KA'
                    ? 'ყოველი მარცვალი გადის კაპინგს 85+ SCA ქულით.'
                    : 'Каждая партия обжаривается исключительно под SCA-стандарт 85+.'}
                </p>
              </div>
              <div className="text-[9px] font-mono text-zinc-600 border-t border-zinc-900 pt-2.5 mt-2">
                © {new Date().getFullYear()} SHAVI Coffee Roasters Ltd.
              </div>
            </div>

          </div>

          {/* Legal / Policy signatures */}
          <div className="pt-6 border-t border-[#1e1e21]/50 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-600 font-mono gap-3">
            <div>
              <span>Tbilisi Special Roast Coffee Landing — designed for coffee purists.</span>
            </div>
            <div className="flex space-x-4">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">
                Top ↑
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* 8. INTERACTIVE SECURE PAYMENT DISPATCH CHANNELS / BASKET */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        currentLang={currentLang}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
