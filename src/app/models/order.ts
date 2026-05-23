export interface OrderItem {
  product: {
    _id: string;
    name: string;
    price: number;
    image?: string;
  };
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  _id: string;
  user: string;
  items: OrderItem[];
  totalPrice: number;
  status: 'received' | 'approved' | 'on_the_way' | 'delivered';
  paymentMethod: 'cash' | 'credit';
  paymentStatus: 'pending' | 'paid';
  cardLastFour?: string;
  shippingAddress?: string;
  createdAt: string;
  updatedAt: string;
}
