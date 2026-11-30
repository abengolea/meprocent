'use client';

import { useMemo } from 'react';
import { collection, query, orderBy } from 'firebase/firestore';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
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
};

export default function MipCrmPage() {
  const { profile } = useUser();
  const db = useFirestore();
  const allowed = profile?.role === 'admin' || profile?.role === 'super_admin';

  const oppQuery = useMemo(() => {
    if (!db || !allowed) return null;
    return query(collection(db, 'mipOportunidades'), orderBy('createdAt', 'desc'));
  }, [db, allowed]);
  const perfilQuery = useMemo(() => {
    if (!db || !allowed) return null;
    return query(collection(db, 'mipPerfiles'), orderBy('createdAt', 'desc'));
  }, [db, allowed]);

  const { data: oportunidades, loading: loadingOpp } = useCollection<MipRow>(oppQuery);
  const { data: perfiles, loading: loadingPer } = useCollection<MipRow>(perfilQuery);

  if (profile && !allowed) {
    return <p className="text-muted-foreground">No tenés permiso para ver las oportunidades de Industrial Partners.</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Industrial Partners</h1>
        <p className="text-muted-foreground">
          Registro interno de oportunidades y perfiles. No compartir fuera del equipo autorizado.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Oportunidades</CardTitle>
          <CardDescription>Tipo A — proyectos o clientes aportados.</CardDescription>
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
                  <TableHead>Prioridad</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(oportunidades || []).map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-mono text-xs">{row.reference}</TableCell>
                    <TableCell>{row.nombre}</TableCell>
                    <TableCell>{row.especialidad}</TableCell>
                    <TableCell>{row.localidad}</TableCell>
                    <TableCell>
                      <Badge variant={row.priority === 'alta' ? 'default' : 'secondary'}>{row.priority || '—'}</Badge>
                    </TableCell>
                    <TableCell>{row.status ? STATUS_LABELS[row.status] : 'Nueva'}</TableCell>
                  </TableRow>
                ))}
                {(!oportunidades || oportunidades.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-muted-foreground">
                      Todavía no hay oportunidades registradas en Firestore.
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
                  <TableHead>Contacto</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(perfiles || []).map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-mono text-xs">{row.reference}</TableCell>
                    <TableCell>{row.nombre}</TableCell>
                    <TableCell>{row.especialidad}</TableCell>
                    <TableCell>{row.localidad}</TableCell>
                    <TableCell className="text-xs">
                      {row.telefono}
                      <br />
                      {row.email}
                    </TableCell>
                  </TableRow>
                ))}
                {(!perfiles || perfiles.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-muted-foreground">
                      Todavía no hay perfiles registrados en Firestore.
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
