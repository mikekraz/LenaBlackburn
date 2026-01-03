
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  size: string;
  badge?: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  image?: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
