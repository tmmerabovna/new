import { motion } from 'motion/react';
import { Star, MessageSquareCode, Quote } from 'lucide-react';
import { Language } from '../types';
import { REVIEWS, getTranslation } from '../data';

interface ReviewListProps {
  currentLang: Language;
}

export default function ReviewList({ currentLang }: ReviewListProps) {
  return (
    <section id="reviews-section" className="py-20 px-4 bg-[#0a0a0c] relative">
      {/* Background aesthetic line lines and circles */}
      <div className="absolute top-12 left-10 w-40 h-40 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center space-x-2 bg-[#cca353]/10 border border-[#cca353]/20 px-3.5 py-1.5 rounded-full mb-3 text-[#cca353]">
            <Quote className="w-3.5 h-3.5" />
            <span className="text-[11px] font-mono uppercase tracking-widest font-bold">
              {getTranslation('navReviews', currentLang)}
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight" id="reviews-title-h2">
            {getTranslation('reviewsTitle', currentLang)}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-2 max-w-2xl mx-auto leading-relaxed" id="reviews-subtitle-p">
            {getTranslation('reviewsSubtitle', currentLang)}
          </p>
        </div>

        {/* Reviews grid - Staggered entrance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="reviews-tiles-grid">
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#121214] border border-[#212124] rounded-2xl p-6 relative flex flex-col justify-between hover:border-[#cca353]/30 transition-all group"
              id={`review-card-${rev.id}`}
            >
              {/* Quote icon decorative accent */}
              <span className="absolute top-6 right-6 text-[#29292d] group-hover:text-[#cca353]/10 transition-colors pointer-events-none">
                <MessageSquareCode className="w-10 h-10" />
              </span>

              {/* Star Rating */}
              <div className="flex items-center space-x-1 mb-4" id={`stars-rating-rev-${rev.id}`}>
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#cca353] fill-[#cca353]" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic mb-6 relative z-10 flex-1">
                "{currentLang === 'KA' ? rev.textKa : rev.textRu}"
              </p>

              {/* Reviewer Details */}
              <div className="flex items-center space-x-3.5 border-t border-[#202024] pt-4 mt-auto">
                <img
                  src={rev.avatar}
                  alt={currentLang === 'KA' ? rev.authorKa : rev.authorRu}
                  className="w-11 h-11 rounded-full object-cover border border-[#cca353]/20"
                  referrerPolicy="no-referrer"
                  id={`review-avatar-${rev.id}`}
                />
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-xs text-white">
                    {currentLang === 'KA' ? rev.authorKa : rev.authorRu}
                  </span>
                  <span className="font-mono text-[10px] text-gray-500 mt-0.5">
                    {currentLang === 'KA' ? rev.roleKa : rev.roleRu}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
