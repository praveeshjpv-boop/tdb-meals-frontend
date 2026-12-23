import { useCallback, useEffect, useState } from 'react';
import { cancelOrder, getOrders } from '../../api/mockApi';
import type { Order, OrdersQuery, PaginatedOrdersResponse } from '../../types';

interface UseStaffOrdersResult {
  data: PaginatedOrdersResponse | null;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
  cancelOrderInPlace: (orderId: string) => Promise<Order>;
}

export function useStaffOrders(query: OrdersQuery): UseStaffOrdersResult {
  const [data, setData] = useState<PaginatedOrdersResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError(null);

    getOrders(query)
      .then((response) => {
        if (!active) return;
        setData(response);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load orders.');
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [query.date, query.status, query.phone, query.page, query.pageSize, attempt]);

  const cancelOrderInPlace = useCallback(async (orderId: string) => {
    const updated = await cancelOrder(orderId);
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        items: prev.items.map((order) => (order.id === orderId ? updated : order)),
      };
    });
    return updated;
  }, []);

  return { data, isLoading, error, retry, cancelOrderInPlace };
}
