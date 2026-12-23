import { useCallback, useEffect, useState } from 'react';
import { getCentres } from '../../api/mockApi';
import type { Centre } from '../../types';

interface UseCentresResult {
  centres: Centre[];
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useCentres(): UseCentresResult {
  const [centres, setCentres] = useState<Centre[]>([]);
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

    getCentres()
      .then((data) => {
        if (!active) return;
        setCentres(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load pilgrim centres.');
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  return { centres, isLoading, error, retry };
}
