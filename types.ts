export type Language = 'KA' | 'RU';

export interface CoffeeProduct {
  id: string;
  nameKa: string;
  nameRu: string;
  taglineKa: string;
  taglineRu: string;
  descriptionKa: string;
  descriptionRu: string;
  notesKa: string[];
  notesRu: string[];
  intensity: number; // 1-5 scale
  roast: number;      // 1-5 scale
  originKa: string;
  originRu: string;
  processKa: string;
  processRu: string;
  price: number; // in GEL (₾)
  image: string;
}

export type GrindOption = 'beans' | 'espresso' | 'filter' | 'turkish';

export interface CartItem {
  id: string; // unique cart line ID (productId + grind)
  product: CoffeeProduct;
  quantity: number;
  grind: GrindOption;
}

export interface LeadFormInput {
  name: string;
  phone: string;
  preference: string;
  roastPref: string;
  comments?: string;
}

export interface PaymentDetailsInput {
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  cvv: string;
}

export interface OrderState {
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  totalGEL: number;
  paymentMethod: 'card' | 'apple_pay' | 'google_pay';
  timestamp: string;
  orderNumber: string;
}

export interface Review {
  id: string;
  authorKa: string;
  authorRu: string;
  roleKa: string;
  roleRu: string;
  rating: number;
  textKa: string;
  textRu: string;
  avatar: string;
}
