'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { doc } from 'firebase/firestore';
import { useDoc, useFirestore, useUser } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MipAttachments, MipContactLinks, MipFollowUp } from '@/components/mip/mip-follow-up';
import { firestoreDate, isMipStale } from '@/lib/mip/crm';
import {
  STATUS_LABELS,
  necesidadLabel,
  situacionLabel,
  type MipAttachment,
  type MipNote,
  type MipOpportunityStatus,
} from '@/lib/mip/types';

type OpportunityDoc = {
  id: string;
  reference?: string;
  nombre?: string;
  telefono?: string;
  email?: string;
  localidad?: string;
  especialidad?: string;
  descripcion?: string;
  situacion?: string;
  necesidades?: string[];
  valorEstimado?: string;
  capitalEstimado?: string;
  plazoEjecucion?: string;
  fechaInicio?: string;
  condicionesPago?: string;
  recursosPropios?: string;
  sinInformacionEconomica?: boolean;
  priority?: string;
  status?: MipOpportunityStatus;
  recordatorioAt?: string;
  notas?: MipNote[];
  adjuntos?: MipAttachment[];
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

export default function MipOpportunityDetailPage() {
  const params = useParams<{ id: string }>();
  const { profile } = useUser();
  const db = useFirestore();
  const allowed = profile?.role === 'admin' || profile?.role === 'super_admin';
  const docRef = useMemo(() => (db && params.id ? doc(db, 'mipOportunidades', params.id) : null), [db, params.id]);
  const { data: raw, loading } = useDoc(docRef);
  const data = raw as OpportunityDoc | null;

  if (profile && !allowed) {
    return <p className="text-muted-foreground">No tenés permiso para ver esta oportunidad.</p>;
  }
  if (loading) return <p className="text-muted-foreground">Cargando…</p>;
  if (!data) return <p className="text-muted-foreground">No encontramos esa oportunidad.</p>;

  const created = firestoreDate(data.createdAt);
  const stale = isMipStale(data);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Button asChild variant="ghost" size="sm" className="-ml-3 mb-2">
            <Link href="/mip">← Volver al listado</Link>
          </Button>
          <h1 className="text-2xl font-bold tracking-tight">{data.nombre || 'Oportunidad'}</h1>
          <p className="font-mono text-sm text-muted-foreground">{data.reference}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge>{data.status ? STATUS_LABELS[data.status] : 'Nueva'}</Badge>
          {data.priority && <Badge variant="secondary">Prioridad {data.priority}</Badge>}
          {stale && <Badge variant="destructive">Seguimiento vencido</Badge>}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contacto</CardTitle>
          <CardDescription>{created ? `Presentada el ${created.toLocaleString('es-AR')}` : 'Fecha no disponible'}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <MipContactLinks telefono={data.telefono} email={data.email} nombre={data.nombre} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Teléfono" value={data.telefono} />
            <Field label="Correo" value={data.email} />
            <Field label="Localidad" value={data.localidad} />
            <Field label="Especialidad" value={data.especialidad} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Oportunidad</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field label="Descripción" value={data.descripcion} />
          <Field label="Situación" value={data.situacion ? situacionLabel(data.situacion) : undefined} />
          <Field
            label="Necesidades"
            value={data.necesidades?.length ? data.necesidades.map(necesidadLabel).join(', ') : undefined}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Valor estimado" value={data.valorEstimado} />
            <Field label="Capital estimado" value={data.capitalEstimado} />
            <Field label="Plazo" value={data.plazoEjecucion} />
            <Field label="Inicio previsto" value={data.fechaInicio} />
          </div>
          <Field label="Condiciones de pago" value={data.condicionesPago} />
          <Field label="Recursos propios" value={data.recursosPropios} />
          {data.sinInformacionEconomica && (
            <p className="text-sm text-muted-foreground">Marcó que todavía no tiene información económica.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Adjuntos</CardTitle>
        </CardHeader>
        <CardContent>
          <MipAttachments files={data.adjuntos} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seguimiento interno</CardTitle>
          <CardDescription>Estados, recordatorios y notas. Solo el equipo autorizado.</CardDescription>
        </CardHeader>
        <CardContent>
          <MipFollowUp
            collectionName="mipOportunidades"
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
