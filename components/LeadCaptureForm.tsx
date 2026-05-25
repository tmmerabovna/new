import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Send, HelpCircle, Coffee, MessageSquare } from 'lucide-react';
import { Language, LeadFormInput } from '../types';
import { getTranslation } from '../data';

interface LeadCaptureFormProps {
  currentLang: Language;
}

export default function LeadCaptureForm({ currentLang }: LeadCaptureFormProps) {
  const [formData, setFormData] = useState<LeadFormInput>({
    name: '',
    phone: '',
    preference: 'fruit-acid',
    roastPref: 'medium',
    comments: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    // Simulate API storage / server lead delivery delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Trigger a clean local storage record for high fidelity
      const capturedLeads = JSON.parse(localStorage.getItem('shavi_coffee_leads') || '[]');
      capturedLeads.push({
        ...formData,
        id: 'lead-' + Date.now(),
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('shavi_coffee_leads', JSON.stringify(capturedLeads));
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      preference: 'fruit-acid',
      roastPref: 'medium',
      comments: '',
    });
    setIsSubmitted(false);
  };

  return (
    <section
      id="consultation-section"
      className="py-16 px-4 bg-[#09090b] border-t border-b border-[#18181b] relative overflow-hidden"
    >
      {/* Decorative abstract glow grids */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#cca353]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 left-1/4 w-80 h-80 bg-[#cca353]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Text */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 bg-[#cca353]/10 border border-[#cca353]/20 px-3.5 py-1.5 rounded-full mb-3 text-[#cca353]">
            <HelpCircle className="w-4 h-4" />
            <span className="text-[11px] font-mono uppercase tracking-widest font-bold">
              {getTranslation('navConsult', currentLang)}
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight" id="lead-form-title">
            {getTranslation('leadSectionTitle', currentLang)}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-2 max-w-2xl mx-auto leading-relaxed" id="lead-form-subtitle">
            {getTranslation('leadSectionSubtitle', currentLang)}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.form
              key="lead-form-fields"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              onSubmit={handleSubmit}
              className="bg-[#121214] border border-[#212124] rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/40"
              id="coffee-lead-capture"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Form: Client core contacts */}
                <div className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-500 mb-1.5 font-bold tracking-wider">
                      {getTranslation('formName', currentLang)} *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-[#18181b] border border-[#2c2c31] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#cca353] focus:ring-1 focus:ring-[#cca353] transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={currentLang === 'KA' ? 'თქვენი სახელი...' : 'Как к вам обращаться...'}
                      id="lead-input-name"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-500 mb-1.5 font-bold tracking-wider">
                      {getTranslation('formPhone', currentLang)} *
                    </label>
                    <input
                      required
                      type="tel"
                      className="w-full bg-[#18181b] border border-[#2c2c31] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#cca353] focus:ring-1 focus:ring-[#cca353] transition-all"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+995 5__ __ __"
                      id="lead-input-phone"
                    />
                  </div>

                  {/* Optional Comments */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-500 mb-1.5 font-bold tracking-wider">
                      {getTranslation('formComments', currentLang)}
                    </label>
                    <textarea
                      rows={3}
                      className="w-full bg-[#18181b] border border-[#2c2c31] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#cca353] focus:ring-1 focus:ring-[#cca353] transition-all resize-none"
                      value={formData.comments}
                      onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                      placeholder={currentLang === 'KA' ? 'მაგ: მინდა ნაზი ყავა რძისთვის...' : 'Например: ищу кофе с мягким вкусом для заваривания в чашке...'}
                      id="lead-input-comments"
                    />
                  </div>
                </div>

                {/* Right Form: Flavor Preferences & Roasting Selection */}
                <div className="space-y-4">
                  {/* Preferences selector */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-500 mb-2 font-bold tracking-wider">
                      {getTranslation('formPreference', currentLang)}
                    </label>
                    <div className="space-y-2">
                      {[
                        { key: 'fruit-acid', label: getTranslation('formPrefAcid', currentLang) },
                        { key: 'chocolate-nut', label: getTranslation('formPrefBitter', currentLang) },
                        { key: 'caramel-floral', label: getTranslation('formPrefSweet', currentLang) },
                        { key: 'unknown', label: getTranslation('formPrefClassic', currentLang) },
                      ].map((item) => (
                        <label
                          key={item.key}
                          onClick={() => setFormData({ ...formData, preference: item.key })}
                          className={`flex items-start space-x-3 p-3 rounded-xl border text-left cursor-pointer transition-all ${
                            formData.preference === item.key
                              ? 'bg-[#cca353]/5 border-[#cca353] text-[#cca353]'
                              : 'bg-[#18181b]/50 border-[#2c2c31] text-gray-400 hover:border-gray-700'
                          }`}
                        >
                          <input
                            type="radio"
                            name="preference"
                            checked={formData.preference === item.key}
                            onChange={() => {}}
                            className="text-[#cca353] focus:ring-0 mt-0.5"
                          />
                          <span className="text-xs leading-normal">{item.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Roast Preference Selector */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-500 mb-2 font-bold tracking-wider">
                      {getTranslation('formRoast', currentLang)}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: 'light', label: getTranslation('formRoastLight', currentLang) },
                        { key: 'medium', label: getTranslation('formRoastMedium', currentLang) },
                        { key: 'dark', label: getTranslation('formRoastDark', currentLang) },
                      ].map((item) => (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setFormData({ ...formData, roastPref: item.key })}
                          className={`px-2.5 py-2 text-[10px] rounded-lg border text-center font-bold font-sans transition-all cursor-pointer ${
                            formData.roastPref === item.key
                              ? 'bg-[#cca353]/10 border-[#cca353] text-[#cca353]'
                              : 'bg-[#18181b]/50 border-[#2c2c31] text-gray-400 hover:border-gray-700'
                          }`}
                        >
                          {item.label.split(' ')[0]}
                          <span className="block text-[8px] font-normal text-gray-500 mt-0.5">
                            {item.key}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="border-t border-[#212124] pt-5 mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting || !formData.name || !formData.phone}
                  className={`px-6 py-3.5 rounded-xl font-bold font-sans text-xs flex items-center space-x-2 transition-all cursor-pointer ${
                    !formData.name || !formData.phone
                      ? 'bg-gray-800 text-gray-500 border border-[#2d2d32] cursor-not-allowed'
                      : 'bg-[#cca353] hover:bg-[#b08b40] text-[#0c0c0d]'
                  }`}
                  id="lead-submit-btn"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{getTranslation('formBtnSubmit', currentLang)}</span>
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="lead-success-fields"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 20 }}
              className="bg-[#121214] border border-[#212124] rounded-2xl p-8 shadow-xl text-center flex flex-col items-center justify-center max-w-lg mx-auto"
              id="lead-success-card"
            >
              <div className="bg-[#cca353]/10 text-[#cca353] border border-[#cca353]/25 p-4 rounded-full mb-4">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="font-sans font-bold text-xl text-white">
                {getTranslation('formSuccessTitle', currentLang)}
              </h3>
              <p className="text-xs text-gray-400 mt-2.5 leading-relaxed">
                {getTranslation('formSuccessMsg', currentLang)}
              </p>

              {/* Quick feedback summary */}
              <div className="bg-[#18181b] border border-[#222226] rounded-xl p-4 w-full mt-6 text-left text-xs text-gray-400 space-y-2 font-mono">
                <div className="flex items-center text-[10px] uppercase font-bold text-[#cca353] tracking-widest border-b border-[#222226] pb-1.5 mb-1.5">
                  <Coffee className="w-3.5 h-3.5 mr-1" />
                  Your Roast profile Summary
                </div>
                <div>Name: <span className="text-white font-sans">{formData.name}</span></div>
                <div>Flavor: <span className="text-white font-sans">{formData.preference}</span></div>
                <div>Roast Level: <span className="text-white font-sans uppercase text-[#cca353]">{formData.roastPref}</span></div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 font-sans text-xs text-[#cca353] hover:underline cursor-pointer"
              >
                {currentLang === 'KA' ? 'ახალი კონსულტაცია' : 'Пройти опрос заново'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
