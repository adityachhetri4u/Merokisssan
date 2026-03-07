import { useState, useEffect, useCallback } from 'react';
import { fetchWeather, fetchClimateHistory } from '../services/weatherApi';

/**
 * Hook for real-time weather data.
 * Auto-fetches on mount and provides refresh capability.
 */
export function useWeather(lat, lon) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(lat, lon);
      setWeather(data);
    } catch (err) {
      console.error('useWeather:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [lat, lon]);

  useEffect(() => {
    refresh();
    // Auto-refresh every 15 minutes
    const interval = setInterval(refresh, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, [refresh]);

  return { weather, loading, error, refresh };
}

/**
 * Hook for climate history (monthly chart data).
 */
export function useClimateHistory(lat, lon) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const result = await fetchClimateHistory(lat, lon);
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [lat, lon]);

  return { data, loading, error };
}
