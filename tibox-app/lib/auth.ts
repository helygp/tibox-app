import { supabase } from './supabase';

export async function signInWithGoogle(idToken: string, accessToken?: string) {
  return supabase.auth.signInWithIdToken({
    provider: 'google',
    token: idToken,
    access_token: accessToken,
  });
}

export async function signInWithEmail(email: string) {
  return supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true },
  });
}

export async function verifyOtp(email: string, token: string) {
  return supabase.auth.verifyOtp({
    email,
    token,
    type: 'email',
  });
}

export async function signOut() {
  return supabase.auth.signOut();
}

export async function getProfile(userId: string) {
  return supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
}

export async function upsertProfile(userId: string, data: { full_name?: string; avatar_url?: string }) {
  return supabase
    .from('profiles')
    .upsert({ id: userId, ...data }, { onConflict: 'id' });
}
