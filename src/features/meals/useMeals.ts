import { useCallback, useEffect, useState } from 'react';
import { getMeals } from '../../api/mockApi';
import type { Meal } from '../../types';

interface UseMealsResult {
  meals: Meal[];
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useMeals(centreId: string): UseMealsResult {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!centreId) {
      setMeals([]);
      setIsLoading(false);
      setError(null);
      return;
    }

    let active = true;
    setIsLoading(true);
    setError(null);

    getMeals(centreId)
      .then((data) => {
        if (!active) return;
        setMeals(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setMeals([]);
        setError(err instanceof Error ? err.message : 'Unable to load meals.');
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [centreId, attempt]);

  return { meals, isLoading, error, retry };
}
