
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'Personal' | 'Professional' | 'Institutional' | 'Merch';
  isBundle?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  image: string;
}
