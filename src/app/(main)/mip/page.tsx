'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, query, orderBy } from 'firebase/firestore';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { firestoreDate, isClosedStatus, isMipStale } from '@/lib/mip/crm';
import { STATUS_LABELS, type MipOpportunityStatus } from '@/lib/mip/types';

type MipRow = {
  id: string;
  type?: string;
  reference?: string;
  nombre?: string;
  especialidad?: string;
  localidad?: string;
  status?: MipOpportunityStatus;
  priority?: string;
  email?: string;
  telefono?: string;
  createdAt?: unknown;
  recordatorioAt?: string;
};

type Filter = 'todas' | 'nuevas' | 'pendientes' | 'evaluacion' | 'cerradas' | 'vencidas';

function matchesFilter(row: MipRow, filter: Filter) {
  const status = row.status || 'nueva';
  if (filter === 'todas') return true;
  if (filter === 'nuevas') return status === 'nueva';
  if (filter === 'pendientes') return status === 'nueva' || status === 'pendiente_contacto' || status === 'contactado';
  if (filter === 'evaluacion') return status.startsWith('evaluacion') || status === 'preparacion_propuesta' || status === 'negociacion';
  if (filter === 'cerradas') return isClosedStatus(status);
  if (filter === 'vencidas') return isMipStale(row);
  return true;
}

function StatusCell({ row }: { row: MipRow }) {
  const stale = isMipStale(row);
  return (
    <div className="flex flex-col gap-1">
      <Badge variant={row.status === 'nueva' || row.priority === 'alta' ? 'default' : 'secondary'}>
        {row.status ? STATUS_LABELS[row.status] : 'Nueva'}
      </Badge>
      {stale && (
        <span className="text-xs font-medium text-destructive">Sin movimiento / recordatorio vencido</span>
      )}
    </div>
  );
}

function createdLabel(value: unknown) {
  const date = firestoreDate(value);
  if (!date) return '—';
  return date.toLocaleDateString('es-AR');
}

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'nuevas', label: 'Nuevas' },
  { id: 'pendientes', label: 'Pendientes' },
  { id: 'evaluacion', label: 'En evaluación' },
  { id: 'vencidas', label: 'A seguir' },
  { id: 'cerradas', label: 'Cerradas' },
];

export default function MipCrmPage() {
  const { profile } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const allowed = profile?.role === 'admin' || profile?.role === 'super_admin';
  const [filter, setFilter] = useState<Filter>('todas');

  const oppQuery = useMemo(() => {
    if (!db || !allowed) return null;
    return query(collection(db, 'mipOportunidades'), orderBy('createdAt', 'desc'));
  }, [db, allowed]);
  const perfilQuery = useMemo(() => {
    if (!db || !allowed) return null;
    return query(collection(db, 'mipPerfiles'), orderBy('createdAt', 'desc'));
  }, [db, allowed]);

  const { data: oportunidadesRaw, loading: loadingOpp } = useCollection(oppQuery);
  const { data: perfilesRaw, loading: loadingPer } = useCollection(perfilQuery);
  const oportunidades = (oportunidadesRaw || []) as MipRow[];
  const perfiles = (perfilesRaw || []) as MipRow[];

  if (profile && !allowed) {
    return <p className="text-muted-foreground">No tenés permiso para ver las oportunidades de Industrial Partners.</p>;
  }

  const oppRows = oportunidades.filter((row) => matchesFilter(row, filter));
  const perfilRows = perfiles.filter((row) => matchesFilter(row, filter));
  const nuevas = oportunidades.filter((row) => (row.status || 'nueva') === 'nueva').length;
  const perfilesNuevos = perfiles.filter((row) => (row.status || 'nueva') === 'nueva').length;
  const aSeguir =
    oportunidades.filter((row) => isMipStale(row)).length + perfiles.filter((row) => isMipStale(row)).length;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Industrial Partners</h1>
        <p className="text-muted-foreground">
          Registro interno de oportunidades y perfiles. No compartir fuera del equipo autorizado.
        </p>
        <p className="mt-2 text-sm">
          {nuevas} oportunidad{nuevas === 1 ? '' : 'es'} nueva{nuevas === 1 ? '' : 's'}
          {perfilesNuevos ? ` · ${perfilesNuevos} perfil${perfilesNuevos === 1 ? '' : 'es'} nuevo${perfilesNuevos === 1 ? '' : 's'}` : ''}
          {aSeguir ? ` · ${aSeguir} para contactar o con recordatorio vencido` : ''}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-full border px-3 py-1 text-sm ${
              filter === item.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Oportunidades</CardTitle>
          <CardDescription>Tipo A — proyectos o clientes aportados. Clic para abrir el detalle y cambiar el estado.</CardDescription>
        </CardHeader>
        <CardContent>
          {loadingOpp ? (
            <p className="text-sm text-muted-foreground">Cargando…</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Referencia</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Especialidad</TableHead>
                  <TableHead>Localidad</TableHead>
                  <TableHead>Alta</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {oppRows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="cursor-pointer"
                    onClick={() => router.push(`/mip/oportunidades/${row.id}`)}
                  >
                    <TableCell className="font-mono text-xs">{row.reference}</TableCell>
                    <TableCell>{row.nombre}</TableCell>
                    <TableCell>{row.especialidad}</TableCell>
                    <TableCell>{row.localidad}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{createdLabel(row.createdAt)}</TableCell>
                    <TableCell>
                      <StatusCell row={row} />
                    </TableCell>
                  </TableRow>
                ))}
                {oppRows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-muted-foreground">
                      {loadingOpp ? 'Cargando…' : 'No hay oportunidades en este filtro.'}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Perfiles profesionales</CardTitle>
          <CardDescription>Tipo B — red de capacidades. No es una bolsa de empleo.</CardDescription>
        </CardHeader>
        <CardContent>
          {loadingPer ? (
            <p className="text-sm text-muted-foreground">Cargando…</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Referencia</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Especialidad</TableHead>
                  <TableHead>Localidad</TableHead>
                  <TableHead>Alta</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {perfilRows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="cursor-pointer"
                    onClick={() => router.push(`/mip/perfiles/${row.id}`)}
                  >
                    <TableCell className="font-mono text-xs">{row.reference}</TableCell>
                    <TableCell>{row.nombre}</TableCell>
                    <TableCell>{row.especialidad}</TableCell>
                    <TableCell>{row.localidad}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{createdLabel(row.createdAt)}</TableCell>
                    <TableCell>
                      <StatusCell row={row} />
                    </TableCell>
                  </TableRow>
                ))}
                {perfilRows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-muted-foreground">
                      No hay perfiles en este filtro.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
