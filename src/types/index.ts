export interface Centre {
  id: string;
  name: string;
  location: string;
  description: string;
}

export interface Meal {
  id: string;
  centreId: string;
  name: string;
  description: string;
  priceInr: number;
  servingWindow: string;
  category: 'Breakfast' | 'Lunch' | 'Prasadam' | 'Dinner';
  active: boolean;
}

export interface DiningHall {
  id: string;
  centreId: string;
  name: string;
  capacity: number;
  timings: string;
}

export type OrderStatus = 'CONFIRMED' | 'CANCELLED';

export interface OrderItem {
  mealId: string;
  name: string;
  priceInr: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  centreId: string;
  centreName: string;
  diningHallId: string;
  diningHallName: string;
  pilgrimName: string;
  phone: string;
  mealDate: string; // YYYY-MM-DD
  items: OrderItem[];
  totalAmountInr: number;
  status: OrderStatus;
  createdAt: string; // ISO timestamp
}

export interface CreateOrderRequest {
  centreId: string;
  diningHallId: string;
  pilgrimName: string;
  phone: string;
  mealDate: string;
  items: OrderItem[];
}

export interface OrdersQuery {
  date?: string;
  status?: OrderStatus | 'ALL';
  phone?: string;
  page: number;
  pageSize: number;
}

export interface PaginatedOrdersResponse {
  items: Order[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface CartItem {
  mealId: string;
  centreId: string;
  name: string;
  priceInr: number;
  quantity: number;
}
