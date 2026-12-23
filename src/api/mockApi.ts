import type {
  Centre,
  CreateOrderRequest,
  DiningHall,
  Meal,
  Order,
  OrdersQuery,
  PaginatedOrdersResponse,
} from '../types';
import {
  SEED_CENTRES,
  SEED_DINING_HALLS,
  SEED_MEALS,
  createSeedOrders,
} from './mockData';

interface MockApiConfig {
  failureRate: number;
  minLatencyMs: number;
  maxLatencyMs: number;
}

const DEFAULT_CONFIG: MockApiConfig = {
  failureRate: 0.1,
  minLatencyMs: 200,
  maxLatencyMs: 1000,
};

let config: MockApiConfig = { ...DEFAULT_CONFIG };
let ordersDb: Order[] = createSeedOrders();
let nextOrderSequence = 2001;

export function setFailureRate(rate: number): void {
  config.failureRate = Math.max(0, Math.min(1, rate));
}

export function setLatencyRange(minMs: number, maxMs: number): void {
  config.minLatencyMs = Math.max(0, minMs);
  config.maxLatencyMs = Math.max(config.minLatencyMs, maxMs);
}

export function resetMockApiConfig(): void {
  config = { ...DEFAULT_CONFIG };
}

export function resetMockDb(): void {
  ordersDb = createSeedOrders();
  nextOrderSequence = 2001;
}

function getDelayMs(): number {
  const spread = config.maxLatencyMs - config.minLatencyMs;
  if (spread <= 0) return config.minLatencyMs;
  return config.minLatencyMs + Math.floor(Math.random() * (spread + 1));
}

async function simulateNetwork<T>(data: T, errorMessage: string): Promise<T> {
  const delayMs = getDelayMs();
  if (delayMs > 0) {
    await new Promise<void>((resolve) => setTimeout(resolve, delayMs));
  }

  if (Math.random() < config.failureRate) {
    throw new Error(errorMessage);
  }

  return structuredClone(data);
}

export async function getCentres(): Promise<Centre[]> {
  return simulateNetwork(
    SEED_CENTRES,
    'Unable to load pilgrim centres. Please try again.',
  );
}

export async function getMeals(centreId: string): Promise<Meal[]> {
  const meals = SEED_MEALS.filter((meal) => meal.centreId === centreId);
  return simulateNetwork(
    meals,
    'Unable to load meals for the selected centre. Please retry.',
  );
}

export async function getDiningHalls(centreId: string): Promise<DiningHall[]> {
  const halls = SEED_DINING_HALLS.filter((hall) => hall.centreId === centreId);
  return simulateNetwork(
    halls,
    'Unable to load dining halls. Please try again.',
  );
}

export async function createOrder(request: CreateOrderRequest): Promise<Order> {
  if (request.items.length === 0) {
    throw new Error('Cannot place an order with an empty cart.');
  }

  const centre = SEED_CENTRES.find((item) => item.id === request.centreId);
  const hall = SEED_DINING_HALLS.find(
    (item) => item.id === request.diningHallId && item.centreId === request.centreId,
  );

  if (!centre || !hall) {
    throw new Error('Selected centre or dining hall could not be found.');
  }

  const seq = nextOrderSequence;
  const totalAmountInr = request.items.reduce(
    (sum, item) => sum + item.priceInr * item.quantity,
    0,
  );

  const newOrder: Order = {
    id: `order-${seq}`,
    orderNumber: `TDB-${seq}`,
    centreId: centre.id,
    centreName: centre.name,
    diningHallId: hall.id,
    diningHallName: hall.name,
    pilgrimName: request.pilgrimName.trim(),
    phone: request.phone.trim(),
    mealDate: request.mealDate,
    items: request.items.map((item) => ({ ...item })),
    totalAmountInr,
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
  };

  const result = await simulateNetwork(
    newOrder,
    'We could not confirm your order due to a temporary connection issue. Your cart is safe—please try again.',
  );

  nextOrderSequence += 1;
  ordersDb = [result, ...ordersDb];
  return result;
}

export async function getOrders(
  query: OrdersQuery,
): Promise<PaginatedOrdersResponse> {
  const normalizedPhone = (query.phone ?? '').trim().replace(/\s+/g, '');

  const filtered = ordersDb.filter((order) => {
    if (query.date && order.mealDate !== query.date) {
      return false;
    }
    if (query.status && query.status !== 'ALL' && order.status !== query.status) {
      return false;
    }
    if (normalizedPhone && !order.phone.includes(normalizedPhone)) {
      return false;
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / query.pageSize));
  const safePage = Math.max(1, Math.min(query.page, totalPages));
  const startIndex = (safePage - 1) * query.pageSize;
  const items = filtered.slice(startIndex, startIndex + query.pageSize);

  return simulateNetwork(
    {
      items,
      total,
      page: safePage,
      pageSize: query.pageSize,
      totalPages,
    },
    'Unable to load orders right now. Please retry.',
  );
}

export async function cancelOrder(orderId: string): Promise<Order> {
  const existing = ordersDb.find((order) => order.id === orderId);
  if (!existing) {
    throw new Error('Order could not be found.');
  }

  const updated: Order = { ...existing, status: 'CANCELLED' };
  const result = await simulateNetwork(
    updated,
    'Could not cancel the order due to a network error. Please try again.',
  );

  ordersDb = ordersDb.map((order) => (order.id === orderId ? result : order));
  return result;
}
