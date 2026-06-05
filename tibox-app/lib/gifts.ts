import { supabase } from './supabase';
import type { GiftDraft } from '@/types';
import { hashPasscode } from './passcode';
import { generateSlug } from './slug';

export async function createGift(senderId: string, draft: GiftDraft) {
  const slug = generateSlug(draft.recipientName);
  const passcodeHash = await hashPasscode(draft.passcode);

  const deliveryAt = draft.deliveryMode === 'Agendar' && draft.deliveryDate
    ? new Date(draft.deliveryDate).toISOString()
    : new Date().toISOString();

  const { data, error } = await supabase
    .from('gifts')
    .insert({
      sender_id: senderId,
      recipient_name: draft.recipientName,
      recipient_birthday: draft.birthday || null,
      relation: draft.relation,
      gift_type: draft.giftType,
      mood: draft.mood || null,
      music_genre: draft.genre || null,
      message: draft.message || null,
      delivery_mode: draft.deliveryMode,
      delivery_date: draft.deliveryDate || null,
      notify_whatsapp: draft.notifyWhats,
      recipient_phone: draft.recipientPhone || null,
      passcode: passcodeHash,
      address: draft.address || null,
      status: 'generating',
      slug,
      delivery_at: deliveryAt,
    })
    .select()
    .single();

  return { data, error };
}

export async function getGiftsByUser(userId: string) {
  return supabase
    .from('gifts')
    .select('*')
    .eq('sender_id', userId)
    .order('created_at', { ascending: false });
}

export async function getGiftBySlug(slug: string) {
  return supabase
    .from('gifts')
    .select('*')
    .eq('slug', slug)
    .single();
}

export async function updateGiftStatus(
  giftId: string,
  status: string,
  clipUrl?: string
) {
  return supabase
    .from('gifts')
    .update({ status, clip_url: clipUrl ?? null })
    .eq('id', giftId);
}

export async function markGiftOpened(giftId: string) {
  return supabase
    .from('gifts')
    .update({ status: 'opened', opened_at: new Date().toISOString() })
    .eq('id', giftId);
}

export async function validatePasscode(giftId: string, attempt: string): Promise<boolean> {
  const { data } = await supabase
    .from('gifts')
    .select('passcode')
    .eq('id', giftId)
    .single();

  if (!data) return false;
  const { verifyPasscode } = await import('./passcode');
  return verifyPasscode(attempt, data.passcode);
}

export async function uploadGiftMedia(
  giftId: string,
  uri: string,
  index: number
): Promise<string | null> {
  try {
    const response = await fetch(uri);
    const blob = await response.blob();
    const ext = uri.split('.').pop() ?? 'jpg';
    const path = `${giftId}/photo_${index}.${ext}`;

    const { error } = await supabase.storage
      .from('gift-media')
      .upload(path, blob, { contentType: `image/${ext}`, upsert: true });

    if (error) return null;

    const { data: url } = supabase.storage.from('gift-media').getPublicUrl(path);
    return url.publicUrl;
  } catch {
    return null;
  }
}

export async function submitPartnerLead(lead: {
  businessName: string;
  city: string;
  serviceType: string;
  whatsapp: string;
}) {
  return supabase.from('partner_leads').insert({
    business_name: lead.businessName,
    city: lead.city,
    service_type: lead.serviceType,
    whatsapp: lead.whatsapp,
  });
}
