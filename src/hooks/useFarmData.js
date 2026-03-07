import { useState, useEffect, useCallback } from 'react';
import { getFarmerProfile, upsertFarmerProfile, getFinancialRecords, addFinancialRecord } from '../services/farmDataService';

/**
 * Hook for farmer profile data with Supabase persistence.
 */
export function useFarmerProfile(userId) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    (async () => {
      const data = await getFarmerProfile(userId);
      if (!cancelled) {
        setProfile(data);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [userId]);

  const updateProfile = useCallback(async (updates) => {
    if (!userId) return;
    const updated = await upsertFarmerProfile(userId, { ...profile, ...updates });
    setProfile(updated);
    return updated;
  }, [userId, profile]);

  return { profile, loading, updateProfile };
}

/**
 * Hook for financial records.
 */
export function useFinancialRecords(userId) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    (async () => {
      const data = await getFinancialRecords(userId);
      if (!cancelled) {
        setRecords(data);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [userId]);

  const addRecord = useCallback(async (record) => {
    if (!userId) return;
    const newRecord = await addFinancialRecord(userId, record);
    setRecords((prev) => [newRecord, ...prev]);
    return newRecord;
  }, [userId]);

  return { records, loading, addRecord };
}
