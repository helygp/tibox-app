import React, { createContext, useContext, useState } from 'react';
import type { GiftDraft } from '@/types';

const INITIAL: GiftDraft = {
  recipientName: '',
  birthday: '',
  relation: '',
  photoCount: 0,
  photoUris: [],
  giftType: 'digital',
  mood: '',
  genre: '',
  message: '',
  deliveryMode: 'Agendar',
  deliveryDate: '',
  notifyWhats: false,
  recipientPhone: '',
  passcode: '',
  address: '',
};

interface GiftCtx {
  draft: GiftDraft;
  setDraft: (patch: Partial<GiftDraft>) => void;
  resetDraft: () => void;
}

const GiftContext = createContext<GiftCtx>({
  draft: INITIAL,
  setDraft: () => {},
  resetDraft: () => {},
});

export function GiftProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraftRaw] = useState<GiftDraft>(INITIAL);

  const setDraft = (patch: Partial<GiftDraft>) =>
    setDraftRaw(s => ({ ...s, ...patch }));

  const resetDraft = () => setDraftRaw(INITIAL);

  return (
    <GiftContext.Provider value={{ draft, setDraft, resetDraft }}>
      {children}
    </GiftContext.Provider>
  );
}

export const useGift = () => useContext(GiftContext);
