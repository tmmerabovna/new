import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Plus, Minus, Trash2, CreditCard, ShieldCheck, 
  Sparkles, CheckCircle2, Ticket, MapPin, Receipt, ArrowRight, Download 
} from 'lucide-react';
import { CartItem, Language, GrindOption, PaymentDetailsInput } from '../types';
import { getTranslation } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  currentLang: Language;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  currentLang,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  // Checkout Customer fields
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  
  // Checkout Card fields
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'google_pay'>('card');
  const [cardInfo, setCardInfo] = useState<PaymentDetailsInput>({
    cardNumber: '',
    cardHolder: '',
    expiry: '',
    cvv: '',
  });

  const [isPaying, setIsPaying] = useState(false);
  const [orderNum, setOrderNum] = useState('');

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Helper payment formatting
  const handleCardNumberChange = (val: string) => {
    // strip non digits
    const digitsOnly = val.replace(/\D/g, '');
    // format to XXXX XXXX XXXX XXXX
    const formatted = digitsOnly.substring(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardInfo({ ...cardInfo, cardNumber: formatted });
  };

  const handleExpiryChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, '');
    let formatted = digitsOnly;
    if (digitsOnly.length > 2) {
      formatted = `${digitsOnly.substring(0, 2)}/${digitsOnly.substring(2, 4)}`;
    }
    setCardInfo({ ...cardInfo, expiry: formatted });
  };

  const handleCvvChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, '');
    setCardInfo({ ...cardInfo, cvv: digitsOnly.substring(0, 3) });
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !deliveryAddress) return;
    if (paymentMethod === 'card' && (!cardInfo.cardNumber || !cardInfo.expiry || !cardInfo.cvv)) return;

    setIsPaying(true);
    
    // Simulate real high-end banking response latency
    setTimeout(() => {
      // Create order number
      const mockOrderNo = `SHAVI-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderNum(mockOrderNo);
      setIsPaying(false);
      setStep('success');
      
      // Save order in localized database
      const orderHistory = JSON.parse(localStorage.getItem('shavi_coffee_orders') || '[]');
      orderHistory.push({
        orderNumber: mockOrderNo,
        items: cart,
        customerName,
        customerPhone,
        deliveryAddress,
        totalGEL: cartTotal,
        paymentMethod,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('shavi_coffee_orders', JSON.stringify(orderHistory));
    }, 2000);
  };

  const triggerMockGoogleApplePay = (method: 'apple_pay' | 'google_pay') => {
    setPaymentMethod(method);
    setIsPaying(true);
    setTimeout(() => {
      const mockOrderNo = `SHAVI-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderNum(mockOrderNo);
      setIsPaying(false);
      setStep('success');
    }, 1500);
  };

  const handleResetWorkflow = () => {
    onClearCart();
    setStep('cart');
    setCustomerName('');
    setCustomerPhone('');
    setDeliveryAddress('');
    setCardInfo({ cardNumber: '', cardHolder: '', expiry: '', cvv: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
            id="cart-drawer-overlay"
          />

          {/* Drawer Panel Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[#0c0c0d] border-l border-[#212124] z-[51] text-white flex flex-col shadow-2xl h-full outline-none"
            id="cart-drawer-container"
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="p-5 border-b border-[#212124] flex items-center justify-between bg-[#111113]">
              <div className="flex items-center space-x-2">
                <Receipt className="w-5 h-5 text-[#cca353]" />
                <h3 className="font-sans font-bold text-base uppercase tracking-wider" id="cart-drawer-title">
                  {step === 'cart' && getTranslation('cartTitle', currentLang)}
                  {step === 'checkout' && getTranslation('paymentTitle', currentLang)}
                  {step === 'success' && 'Receipt / შეკვეთა'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors cursor-pointer"
                id="cart-drawer-close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inner dynamic view based on step workflow */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              
              {/* PAGE 1: CART OVERVIEW */}
              {step === 'cart' && (
                <>
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4" id="cart-empty-message">
                      <div className="p-4 bg-gray-900 border border-gray-800 rounded-full text-gray-500">
                        <Trash2 className="w-8 h-8" />
                      </div>
                      <p className="text-sm text-gray-400 max-w-xs leading-relaxed font-sans">
                        {getTranslation('cartEmpty', currentLang)}
                      </p>
                      <button
                        onClick={onClose}
                        className="text-xs text-[#cca353] hover:underline font-bold"
                      >
                        {currentLang === 'KA' ? 'მაღაზიის დათვალიერება' : 'Вернуться к витрине'}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4" id="cart-items-collection">
                      {/* Free shipping banner */}
                      <div className="bg-[#cca353]/10 border border-[#cca353]/20 rounded-xl p-3 flex items-center space-x-2.5 text-xs text-[#cca353] font-medium font-sans">
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>{getTranslation('deliveryFree', currentLang)}</span>
                      </div>

                      {/* Line Items */}
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center space-x-4 bg-[#121214] border border-[#212124] rounded-xl p-3.5 relative hover:border-gray-800 transition-colors"
                          id={`cart-row-${item.id}`}
                        >
                          {/* Image */}
                          <div className="w-14 h-14 bg-zinc-950 p-1.5 rounded-lg border border-zinc-900 flex items-center justify-center shrink-0">
                            <img
                              src={item.product.image}
                              alt={item.product.nameKa}
                              className="w-full h-full object-contain"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              <h4 className="font-sans font-bold text-xs sm:text-sm text-white truncate pr-1">
                                {currentLang === 'KA' ? item.product.nameKa : item.product.nameRu}
                              </h4>
                              {/* Price */}
                              <span className="font-mono text-xs font-extrabold text-white shrink-0 ml-1">
                                {item.product.price * item.quantity} ₾
                              </span>
                            </div>
                            
                            <p className="text-[10px] text-[#cca353] font-mono tracking-wide mt-0.5">
                              {getTranslation('grindShort', currentLang)}: {getTranslation(`grind${item.grind.charAt(0).toUpperCase() + item.grind.slice(1)}`, currentLang)}
                            </p>

                            {/* Quantity buttons */}
                            <div className="flex items-center justify-between mt-2 pt-1 border-t border-zinc-900">
                              <div className="flex items-center space-x-2 bg-zinc-900 border border-zinc-850 rounded-lg p-0.5" id={`qty-bar-${item.id}`}>
                                <button
                                  onClick={() => onUpdateQty(item.id, -1)}
                                  className="p-1 hover:bg-zinc-800 rounded-md text-gray-400 hover:text-white transition-colors cursor-pointer"
                                  id={`qty-dec-${item.id}`}
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-xs font-bold font-mono px-2 text-white" id={`qty-sum-${item.id}`}>
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQty(item.id, 1)}
                                  className="p-1 hover:bg-zinc-800 rounded-md text-gray-400 hover:text-white transition-colors cursor-pointer"
                                  id={`qty-inc-${item.id}`}
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              {/* Remove trigger */}
                              <button
                                onClick={() => onRemoveItem(item.id)}
                                className="text-gray-500 hover:text-red-400 transition-colors p-1"
                                id={`qty-del-${item.id}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Pricing Summary */}
                      <div className="bg-[#111113] border border-[#212124] rounded-xl p-4 mt-6">
                        <div className="flex justify-between items-center mb-1.5 text-xs text-gray-500 font-mono text-[10px] uppercase">
                          <span>Delivery to Tbilisi</span>
                          <span className="text-green-500 text-[11px] font-bold">FREE / უფასო</span>
                        </div>
                        <div className="flex justify-between items-center pt-2.5 border-t border-[#1e1e21]">
                          <span className="font-sans font-medium text-sm text-gray-300">
                            {getTranslation('itemTotal', currentLang)}
                          </span>
                          <span className="font-mono text-xl font-extrabold text-[#cca353]" id="cart-total-value">
                            {cartTotal} ₾
                          </span>
                        </div>
                      </div>

                      {/* Checkout Action Button */}
                      <div className="pt-2">
                        <button
                          onClick={() => setStep('checkout')}
                          className="w-full bg-[#cca353] hover:bg-[#b08b40] text-[#0c0c0d] p-4 rounded-xl font-sans font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-[#cca353]/10 transition-all cursor-pointer"
                          id="proceed-checkout-btn"
                        >
                          <span>{getTranslation('checkoutBtn', currentLang)}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* PAGE 2: CHECKOUT & CREDIT CARD FORM */}
              {step === 'checkout' && (
                <form onSubmit={handleCheckoutSubmit} className="space-y-5" id="checkout-form-wizard">
                  
                  {/* Total indicator */}
                  <div className="flex justify-between items-center bg-[#18181b] p-3.5 rounded-xl border border-[#27272b]">
                    <span className="text-xs text-gray-400 font-sans">
                      {currentLang === 'KA' ? 'გადასახდელი თანხა' : 'Общая сумма к оплате'}
                    </span>
                    <span className="text-lg font-mono font-extrabold text-[#cca353]">
                      {cartTotal} ₾
                    </span>
                  </div>

                  {/* APPLE PAY / GOOGLE PAY EXTRAS */}
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => triggerMockGoogleApplePay('apple_pay')}
                        className="bg-white hover:bg-gray-100 text-[#0c0c0d] font-bold py-2.5 px-4 rounded-lg flex items-center justify-center space-x-2 text-[11px] cursor-pointer"
                        id="apple-pay-shortcut"
                      >
                        <span className="font-sans font-black"> Pay</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => triggerMockGoogleApplePay('google_pay')}
                        className="bg-[#1e1e21] border border-gray-700 hover:bg-gray-800 text-white font-bold py-2.5 px-4 rounded-lg flex items-center justify-center space-x-2 text-[11px] cursor-pointer"
                        id="google-pay-shortcut"
                      >
                        <span className="font-sans font-extrabold text-blue-400">G</span>
                        <span className="text-gray-300">Pay</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-px bg-[#212124] flex-1" />
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Or pay with card</span>
                      <div className="h-px bg-[#212124] flex-1" />
                    </div>
                  </div>

                  {/* DELIVERY DETAILS */}
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase font-mono tracking-widest text-[#cca353] font-bold border-b border-[#212124] pb-1.5 flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      Details in Tbilisi
                    </h4>
                    
                    {/* Recipient Name */}
                    <div>
                      <label className="block text-[10px] uppercase font-mono text-gray-500 mb-1 font-bold">
                        {getTranslation('clientName', currentLang)} *
                      </label>
                      <input
                        required
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-[#111113] border border-[#242428] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#cca353]"
                        id="checkout-recipient-name"
                      />
                    </div>

                    {/* Recipient Phone */}
                    <div>
                      <label className="block text-[10px] uppercase font-mono text-gray-500 mb-1 font-bold">
                        {getTranslation('clientPhone', currentLang)} *
                      </label>
                      <input
                        required
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+995 5__ __ __"
                        className="w-full bg-[#111113] border border-[#242428] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#cca353]"
                        id="checkout-recipient-phone"
                      />
                    </div>

                    {/* Delivery Address */}
                    <div>
                      <label className="block text-[10px] uppercase font-mono text-gray-500 mb-1 font-bold">
                        {getTranslation('clientAddress', currentLang)} *
                      </label>
                      <input
                        required
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder={getTranslation('clientAddressPlaceholder', currentLang)}
                        className="w-full bg-[#111113] border border-[#242428] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#cca353]"
                        id="checkout-recipient-address"
                      />
                    </div>
                  </div>

                  {/* SECURE CARD INPUT */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-3 bg-[#111113] border border-[#212124] rounded-xl p-4">
                      <div className="flex items-center justify-between border-b border-[#212124] pb-2">
                        <span className="text-[10px] uppercase font-bold font-mono text-gray-400 flex items-center">
                          <CreditCard className="w-3.5 h-3.5 mr-1 text-[#cca353]" />
                          Card Information
                        </span>
                        <div className="flex space-x-1">
                          <span className="text-[9px] bg-zinc-800 text-gray-400 font-mono px-1 rounded">VISA</span>
                          <span className="text-[9px] bg-zinc-800 text-gray-400 font-mono px-1 rounded">MC</span>
                        </div>
                      </div>

                      {/* Card Number */}
                      <div>
                        <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1">
                          {getTranslation('cardNum', currentLang)} *
                        </label>
                        <input
                          required={paymentMethod === 'card'}
                          type="text"
                          value={cardInfo.cardNumber}
                          onChange={(e) => handleCardNumberChange(e.target.value)}
                          placeholder="4000 1234 5678 9010"
                          className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#cca353] font-mono tracking-widest"
                          id="checkout-card-num"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {/* Expiry */}
                        <div>
                          <label className="block text-[9px] uppercase font-mono text-gray-550 mb-1">
                            {getTranslation('cardExpiry', currentLang)} *
                          </label>
                          <input
                            required={paymentMethod === 'card'}
                            type="text"
                            value={cardInfo.expiry}
                            onChange={(e) => handleExpiryChange(e.target.value)}
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#cca353] font-mono text-center"
                            id="checkout-card-expiry"
                          />
                        </div>

                        {/* CVV */}
                        <div>
                          <label className="block text-[9px] uppercase font-mono text-gray-550 mb-1">
                            {getTranslation('cardCVC', currentLang)} *
                          </label>
                          <input
                            required={paymentMethod === 'card'}
                            type="password"
                            value={cardInfo.cvv}
                            onChange={(e) => handleCvvChange(e.target.value)}
                            placeholder="•••"
                            className="w-full bg-[#18181b] border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#cca353] font-mono text-center tracking-widest"
                            id="checkout-card-cvv"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Trust indicator */}
                  <div className="flex items-center justify-center space-x-1.5 text-gray-500 text-[10px] uppercase font-mono tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-[#cca353]" />
                    <span>{getTranslation('billingSecured', currentLang)}</span>
                  </div>

                  {/* Navigation Actions */}
                  <div className="flex space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="w-1/3 border border-zinc-800 text-gray-400 hover:text-white rounded-xl text-xs py-3.5 font-bold cursor-pointer"
                      id="checkout-back-to-cart"
                    >
                      {currentLang === 'KA' ? 'უკან' : 'Назад в корзину'}
                    </button>
                    <button
                      type="submit"
                      disabled={isPaying || !customerName || !customerPhone || !deliveryAddress}
                      className={`w-2/3 p-3.5 rounded-xl text-xs font-bold font-sans flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                        !customerName || !customerPhone || !deliveryAddress
                          ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                          : 'bg-[#cca353] hover:bg-[#b08b40] text-[#0c0c0d]'
                      }`}
                      id="checkout-final-pay"
                    >
                      {isPaying ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>{getTranslation('payProcessing', currentLang)}</span>
                        </>
                      ) : (
                        <span>{getTranslation('payBtnSubmit', currentLang)} ({cartTotal} ₾)</span>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* PAGE 3: ORDER SUCCESS CONGRATULATIONS AND DETAILED MOCK RECEIPT */}
              {step === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-6"
                  id="checkout-success-view"
                >
                  <div className="bg-[#cca353]/15 border border-[#cca353]/35 text-[#cca353] p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div>
                    <h3 className="font-sans font-extrabold text-lg sm:text-xl text-white">
                      {getTranslation('successTitle', currentLang)}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2">
                      {getTranslation('successGreeting', currentLang)}
                    </p>
                  </div>

                  {/* VISUAL RECEIPT BOX */}
                  <div className="bg-[#111113] border border-[#212124] rounded-2xl p-5 text-left text-xs text-gray-300 font-mono space-y-3.5 relative overflow-hidden" id="receipt-payload">
                    {/* Visual torn edges aesthetic header */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#cca353]" />
                    
                    <div className="flex justify-between items-center text-[10px] text-[#cca353] uppercase tracking-widest font-bold pb-2 border-b border-[#212124]">
                      <span>SHAVI COFFEE RECEIPT/ჩეკი</span>
                      <span className="bg-green-950 text-green-300 px-1.5 py-0.5 rounded text-[8px]">PAID</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Order Number:</span>
                      <span className="text-white font-bold">{orderNum}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Recipient:</span>
                      <span className="text-white font-sans">{customerName || 'Tbilisi Guest'}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Phone:</span>
                      <span className="text-white font-sans">{customerPhone || 'N/A'}</span>
                    </div>

                    <div className="flex flex-col space-y-1">
                      <span className="text-gray-500">Address in Tbilisi:</span>
                      <span className="text-white font-sans bg-[#1b1b1e] border border-zinc-800 p-2 rounded text-[11px] leading-relaxed">
                        {deliveryAddress || 'Pick up at Vera district roasted facility'}
                      </span>
                    </div>

                    <div className="border-t border-dashed border-[#29292d] pt-3.5">
                      <span className="text-[10px] text-[#cca353] uppercase font-bold tracking-wider mb-2 block">Items Bought:</span>
                      <div className="space-y-1.5">
                        {cart.map((it) => (
                          <div key={it.id} className="flex justify-between text-[11px]">
                            <span className="text-gray-400 truncate max-w-[200px] font-sans">
                              {currentLang === 'KA' ? it.product.nameKa : it.product.nameRu} ({getTranslation(`grind${it.grind.charAt(0).toUpperCase() + it.grind.slice(1)}`, currentLang)}) x{it.quantity}
                            </span>
                            <span className="text-white font-mono shrink-0">{it.product.price * it.quantity} ₾</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-[#29292d] pt-3.5 flex justify-between items-center">
                      <span className="uppercase font-bold text-gray-400">Total Sum GEL:</span>
                      <span className="text-base font-extrabold text-[#cca353]">{cartTotal} ₾</span>
                    </div>
                  </div>

                  {/* Explanatory text */}
                  <div className="bg-[#1c1c1e] p-3 rounded-xl border border-zinc-800 text-[11px] text-gray-450 leading-relaxed text-left space-y-2">
                    <p className="flex items-start text-zinc-300">
                      <span className="text-[#cca353] mr-1.5">⚡</span>
                      {getTranslation('successDetail1', currentLang)}
                    </p>
                    <p className="flex items-start text-zinc-300">
                      <span className="text-[#cca353] mr-1.5">✉️</span>
                      {getTranslation('successDetail2', currentLang)}
                    </p>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <button
                      onClick={handleResetWorkflow}
                      className="flex-1 bg-[#cca353] hover:bg-[#b08b40] text-[#0c0c0d] py-3 rounded-xl font-sans font-bold text-xs cursor-pointer transition-all active:scale-95"
                      id="order-success-return"
                    >
                      {getTranslation('continueShopping', currentLang)}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="flex-1 border border-zinc-800 hover:border-zinc-700 text-gray-300 py-3 rounded-xl font-sans font-semibold text-xs flex items-center justify-center space-x-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{currentLang === 'KA' ? 'ჩეკის შენახვა' : 'Сохранить кассовый чек'}</span>
                    </button>
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
