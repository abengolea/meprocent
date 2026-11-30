'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { doc } from 'firebase/firestore';
import { useDoc, useFirestore, useUser } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MipContactLinks, MipFollowUp } from '@/components/mip/mip-follow-up';
import { firestoreDate, isMipStale } from '@/lib/mip/crm';
import { STATUS_LABELS, type MipNote, type MipOpportunityStatus } from '@/lib/mip/types';

type ProfileDoc = {
  id: string;
  reference?: string;
  nombre?: string;
  telefono?: string;
  email?: string;
  localidad?: string;
  especialidad?: string;
  experiencia?: string;
  servicios?: string;
  herramientas?: string;
  capacidadOperativa?: string;
  disponibilidad?: string;
  web?: string;
  presentacion?: string;
  status?: MipOpportunityStatus;
  recordatorioAt?: string;
  notas?: MipNote[];
  createdAt?: unknown;
};

function Field({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 whitespace-pre-wrap">{value}</p>
    </div>
  );
}

export default function MipProfileDetailPage() {
  const params = useParams<{ id: string }>();
  const { profile } = useUser();
  const db = useFirestore();
  const allowed = profile?.role === 'admin' || profile?.role === 'super_admin';
  const docRef = useMemo(() => (db && params.id ? doc(db, 'mipPerfiles', params.id) : null), [db, params.id]);
  const { data: raw, loading } = useDoc(docRef);
  const data = raw as ProfileDoc | null;

  if (profile && !allowed) {
    return <p className="text-muted-foreground">No tenés permiso para ver este perfil.</p>;
  }
  if (loading) return <p className="text-muted-foreground">Cargando…</p>;
  if (!data) return <p className="text-muted-foreground">No encontramos ese perfil.</p>;

  const created = firestoreDate(data.createdAt);
  const stale = isMipStale(data);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Button asChild variant="ghost" size="sm" className="-ml-3 mb-2">
            <Link href="/mip">← Volver al listado</Link>
          </Button>
          <h1 className="text-2xl font-bold tracking-tight">{data.nombre || 'Perfil profesional'}</h1>
          <p className="font-mono text-sm text-muted-foreground">{data.reference}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge>{data.status ? STATUS_LABELS[data.status] : 'Nuevo'}</Badge>
          {stale && <Badge variant="destructive">Seguimiento vencido</Badge>}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contacto</CardTitle>
          <CardDescription>{created ? `Registrado el ${created.toLocaleString('es-AR')}` : 'Fecha no disponible'}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <MipContactLinks telefono={data.telefono} email={data.email} nombre={data.nombre} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Teléfono" value={data.telefono} />
            <Field label="Correo" value={data.email} />
            <Field label="Localidad" value={data.localidad} />
            <Field label="Especialidad" value={data.especialidad} />
            <Field label="Web" value={data.web} />
            <Field label="Disponibilidad" value={data.disponibilidad} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Capacidad profesional</CardTitle>
          <CardDescription>No es un postulante a empleo. Es un perfil para eventuales colaboraciones.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field label="Experiencia" value={data.experiencia} />
          <Field label="Servicios" value={data.servicios} />
          <Field label="Herramientas" value={data.herramientas} />
          <Field label="Capacidad operativa" value={data.capacidadOperativa} />
          <Field label="Presentación" value={data.presentacion} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seguimiento interno</CardTitle>
        </CardHeader>
        <CardContent>
          <MipFollowUp
            collectionName="mipPerfiles"
            id={data.id}
            status={data.status}
            recordatorioAt={data.recordatorioAt}
            notas={data.notas}
          />
        </CardContent>
      </Card>
    </div>
  );
}
