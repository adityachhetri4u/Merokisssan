import { supabase, isSupabaseConfigured } from './supabaseClient';

// ── Auth helpers ──────────────────────────────────────────────────
export async function signUp(email, password, metadata = {}) {
  if (!isSupabaseConfigured()) {
    return { user: _demoUser(email, metadata), error: null };
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: metadata },
  });
  return { user: data?.user ?? null, error };
}

export async function signIn(email, password) {
  if (!isSupabaseConfigured()) {
    return { user: _demoUser(email), error: null };
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { user: data?.user ?? null, error };
}

export async function signOut() {
  if (!isSupabaseConfigured()) return { error: null };
  const { error } = await supabase.auth.signOut();
  return { error };
}

export async function getCurrentUser() {
  if (!isSupabaseConfigured()) return null;
  const { data } = await supabase.auth.getUser();
  return data?.user ?? null;
}

export function onAuthStateChange(callback) {
  if (!isSupabaseConfigured()) return { data: { subscription: { unsubscribe: () => {} } } };
  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ?? null);
  });
}

// ── Farm‑data helpers (Supabase DB) ──────────────────────────────
export async function getFarmerProfile(userId) {
  if (!isSupabaseConfigured()) return _demoProfile();
  const { data, error } = await supabase
    .from('farmer_profiles')
    .select('*')
    .eq('user_id', userId)
    .single();
  if (error) console.error('getFarmerProfile', error);
  return data ?? _demoProfile();
}

export async function upsertFarmerProfile(userId, profile) {
  if (!isSupabaseConfigured()) return profile;
  const { data, error } = await supabase
    .from('farmer_profiles')
    .upsert({ user_id: userId, ...profile, updated_at: new Date().toISOString() })
    .select()
    .single();
  if (error) console.error('upsertFarmerProfile', error);
  return data ?? profile;
}

export async function getFinancialRecords(userId) {
  if (!isSupabaseConfigured()) return [];
  const { data, error } = await supabase
    .from('financial_records')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false })
    .limit(20);
  if (error) console.error('getFinancialRecords', error);
  return data ?? [];
}

export async function addFinancialRecord(userId, record) {
  if (!isSupabaseConfigured()) return record;
  const { data, error } = await supabase
    .from('financial_records')
    .insert({ user_id: userId, ...record })
    .select()
    .single();
  if (error) console.error('addFinancialRecord', error);
  return data ?? record;
}

// ── Demo / fallback data ─────────────────────────────────────────
function _demoUser(email = 'demo@merokissan.com', metadata = {}) {
  return {
    id: 'demo-user-001',
    email,
    user_metadata: { farmerName: 'Demo Farmer', location: 'Chitwan, Nepal', ...metadata },
  };
}

function _demoProfile() {
  return {
    user_id: 'demo-user-001',
    farmer_name: 'Demo Farmer',
    location: 'Chitwan, Nepal',
    crop_type: 'Mixed Crops',
    land_size: 2.5,
    farm_type: 'Mixed crops',
    phone: '+977-000-0000',
  };
}
