export type GiftType = 'digital' | 'flowers' | 'cake' | 'exp' | 'item';
export type Mood = 'emotive' | 'happy' | 'funny' | 'romantic';
export type MusicGenre = 'Pop' | 'Sertanejo' | 'Gospel' | 'Instrumental' | 'Surprise me';
export type GiftStatus = 'draft' | 'generating' | 'ready' | 'delivered' | 'opened';
export type GiftRelation = 'Amigo' | 'Família' | 'Colega' | 'Amor' | 'Outro';
export type Theme = 'light' | 'dark';

export interface GiftDraft {
  recipientName: string;
  birthday: string;
  relation: GiftRelation | '';
  photoCount: number;
  photoUris: string[];
  giftType: GiftType;
  mood: Mood | '';
  genre: MusicGenre | '';
  message: string;
  deliveryMode: 'Enviar agora' | 'Agendar';
  deliveryDate: string;
  notifyWhats: boolean;
  recipientPhone: string;
  passcode: string;
  address: string;
}

export interface Gift {
  id: string;
  senderId: string;
  recipientName: string;
  recipientBirthday?: string;
  relation: string;
  giftType: GiftType;
  mood?: string;
  musicGenre?: string;
  message?: string;
  deliveryMode: string;
  deliveryDate?: string;
  notifyWhatsapp: boolean;
  recipientPhone?: string;
  passcode: string;
  address?: string;
  status: GiftStatus;
  slug: string;
  clipUrl?: string;
  city?: string;
  createdAt: string;
  deliveryAt?: string;
  openedAt?: string;
}

export interface Profile {
  id: string;
  fullName: string;
  avatarUrl?: string;
  plan: 'free' | 'pro';
  whatsapp?: string;
}

export interface PartnerLead {
  businessName: string;
  city: string;
  serviceType: string;
  whatsapp: string;
}
