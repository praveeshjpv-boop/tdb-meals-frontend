import { useCallback, useEffect, useState } from 'react';
import { getDiningHalls } from '../../api/mockApi';
import type { DiningHall } from '../../types';

interface UseDiningHallsResult {
  diningHalls: DiningHall[];
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useDiningHalls(centreId: string): UseDiningHallsResult {
  const [diningHalls, setDiningHalls] = useState<DiningHall[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!centreId) {
      setDiningHalls([]);
      setIsLoading(false);
      setError(null);
      return;
    }

    let active = true;
    setIsLoading(true);
    setError(null);

    getDiningHalls(centreId)
      .then((data) => {
        if (!active) return;
        setDiningHalls(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setDiningHalls([]);
        setError(err instanceof Error ? err.message : 'Unable to load dining halls.');
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [centreId, attempt]);

  return { diningHalls, isLoading, error, retry };
}
