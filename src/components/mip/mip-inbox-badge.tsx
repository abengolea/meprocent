'use client';

import { useMemo } from 'react';
import { collection, query, where } from 'firebase/firestore';
import { useCollection, useFirestore, useUser } from '@/firebase';

export function MipInboxBadge() {
  const { profile } = useUser();
  const db = useFirestore();
  const allowed = profile?.role === 'admin' || profile?.role === 'super_admin';

  const oppQuery = useMemo(() => {
    if (!db || !allowed) return null;
    return query(collection(db, 'mipOportunidades'), where('status', '==', 'nueva'));
  }, [db, allowed]);
  const perfilQuery = useMemo(() => {
    if (!db || !allowed) return null;
    return query(collection(db, 'mipPerfiles'), where('status', '==', 'nueva'));
  }, [db, allowed]);

  const { data: oportunidades } = useCollection(oppQuery);
  const { data: perfiles } = useCollection(perfilQuery);
  const count = (oportunidades?.length || 0) + (perfiles?.length || 0);
  if (!count) return null;

  return (
    <span className="ml-auto inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold leading-none text-primary-foreground">
      {count > 9 ? '9+' : count}
    </span>
  );
}
