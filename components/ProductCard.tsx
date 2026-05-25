import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Info, ShoppingCart } from 'lucide-react';
import { CoffeeProduct, Language, GrindOption } from '../types';
import { getTranslation } from '../data';

interface ProductCardProps {
  product: CoffeeProduct;
  currentLang: Language;
  onAddToCart: (product: CoffeeProduct, grind: GrindOption) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, currentLang, onAddToCart }) => {
  const [selectedGrind, setSelectedGrind] = useState<GrindOption>('beans');

  const grindOptions: { val: GrindOption; labelKey: string }[] = [
    { val: 'beans', labelKey: 'grindBeans' },
    { val: 'espresso', labelKey: 'grindEspresso' },
    { val: 'filter', labelKey: 'grindFilter' },
    { val: 'turkish', labelKey: 'grindTurkish' },
  ];

  // Helper to render strength ratings (dots)
  const renderScale = (value: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((dot) => (
          <div
            key={dot}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              dot <= value ? 'bg-[#cca353]' : 'bg-gray-700'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#121214] border border-[#212124] rounded-2xl overflow-hidden hover:border-[#cca353]/40 transition-all duration-300 flex flex-col group h-full"
      id={`product-card-${product.id}`}
    >
      {/* Product Image Stage */}
      <div className="relative aspect-[4/3] bg-[#0c0c0d] overflow-hidden flex items-center justify-center p-6 border-b border-[#1f1f22]">
        {/* Subtle radial glow in background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(204,163,83,0.06),transparent_70%)]" />
        
        {/* Actual generated product graphics */}
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={product.image}
          alt={currentLang === 'KA' ? product.nameKa : product.nameRu}
          className="max-h-[190px] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]"
          referrerPolicy="no-referrer"
          id={`product-image-${product.id}`}
        />

        {/* Origin Badge */}
        <span className="absolute top-4 left-4 bg-[#cca353]/10 border border-[#cca353]/30 text-[#cca353] text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full font-bold">
          {currentLang === 'KA' ? product.originKa : product.originRu}
        </span>
      </div>

      {/* Product Details info */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Title & Tagline */}
        <div className="mb-3">
          <h3 className="font-sans font-bold text-lg text-white group-hover:text-[#cca353] transition-colors" id={`product-title-${product.id}`}>
            {currentLang === 'KA' ? product.nameKa : product.nameRu}
          </h3>
          <p className="text-xs text-gray-500 font-medium italic mt-0.5">
            {currentLang === 'KA' ? product.taglineKa : product.taglineRu}
          </p>
        </div>

        {/* Detailed Description */}
        <p className="text-xs text-gray-400 leading-relaxed mb-4 flex-1">
          {currentLang === 'KA' ? product.descriptionKa : product.descriptionRu}
        </p>

        {/* Coffee Stats: Intensity, Roast, Process */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 bg-[#17171a] p-3 rounded-xl border border-[#232327] text-[11px] mb-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-500">{getTranslation('intensity', currentLang)}</span>
            {renderScale(product.intensity)}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">{getTranslation('roast', currentLang)}</span>
            {renderScale(product.roast)}
          </div>
          <div className="col-span-2 pt-1 border-t border-[#232327]/60 flex items-center justify-between">
            <span className="text-gray-500">{getTranslation('processing', currentLang)}</span>
            <span className="text-gray-300 font-mono font-medium text-[10px] uppercase tracking-wide">
              {currentLang === 'KA' ? product.processKa : product.processRu}
            </span>
          </div>
        </div>

        {/* Descriptor Tags / Coffee Notes */}
        <div className="mb-5">
          <div className="flex items-center text-[10px] uppercase font-mono tracking-widest text-[#cca353]/80 mb-2">
            <Sparkles className="w-3.5 h-3.5 mr-1" />
            {getTranslation('notes', currentLang)}
          </div>
          <div className="flex flex-wrap gap-1.5" id={`notes-container-${product.id}`}>
            {(currentLang === 'KA' ? product.notesKa : product.notesRu).map((note, index) => (
              <span
                key={index}
                className="bg-[#1b1b1f] text-gray-300 text-[10px] font-sans px-2.5 py-1 rounded-md border border-[#28282d] hover:border-gray-600 transition-colors"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Grind Selector */}
        <div className="mb-5 border-t border-[#212124] pt-4" id={`grind-selector-container-${product.id}`}>
          <label className="text-[11px] text-gray-500 block mb-2 font-mono uppercase tracking-wider">
            {getTranslation('grindLabel', currentLang)}
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {grindOptions.map((opt) => (
              <button
                key={opt.val}
                onClick={() => setSelectedGrind(opt.val)}
                className={`px-2 py-1.5 text-[10px] rounded-lg border text-left font-sans transition-all cursor-pointer ${
                  selectedGrind === opt.val
                    ? 'bg-[#cca353]/10 border-[#cca353] text-[#cca353] font-bold'
                    : 'bg-[#18181b]/50 border-[#26262b] text-gray-400 hover:border-gray-700'
                }`}
                id={`grind-opt-${product.id}-${opt.val}`}
                type="button"
              >
                {getTranslation(opt.labelKey, currentLang)}
              </button>
            ))}
          </div>
        </div>

        {/* Price & Add to Cart Trigger */}
        <div className="flex items-center justify-between pt-3 border-t border-[#212124] mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Price</span>
            <span className="text-xl font-extrabold text-white font-mono" id={`price-display-${product.id}`}>
              {product.price} <span className="text-[#cca353] ml-0.5">₾</span>
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product, selectedGrind)}
            className="bg-[#cca353] hover:bg-[#b08b40] text-[#0c0c0d] font-sans font-bold text-xs px-4 py-3 rounded-xl transition-all flex items-center space-x-2 shadow-lg shadow-[#cca353]/5 hover:shadow-[#cca353]/15 cursor-pointer active:scale-95"
            id={`btn-add-cart-${product.id}`}
            type="button"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>{getTranslation('addToCart', currentLang)}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
