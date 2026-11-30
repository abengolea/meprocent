'use client';

import { useEffect, useState } from 'react';
import { doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { ref, getDownloadURL } from 'firebase/storage';
import { useFirestore, useStorage, useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { formatFileSize, whatsappDigits } from '@/lib/mip/crm';
import { STATUS_LABELS, STATUS_ORDER, type MipAttachment, type MipNote, type MipOpportunityStatus } from '@/lib/mip/types';

function toLocalInput(iso?: string) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function MipFollowUp({
  collectionName,
  id,
  status,
  recordatorioAt,
  notas,
}: {
  collectionName: 'mipOportunidades' | 'mipPerfiles';
  id: string;
  status?: string;
  recordatorioAt?: string;
  notas?: MipNote[];
}) {
  const db = useFirestore();
  const { profile } = useUser();
  const { toast } = useToast();
  const [nextStatus, setNextStatus] = useState(status || 'nueva');
  const [reminder, setReminder] = useState(toLocalInput(recordatorioAt));
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNextStatus(status || 'nueva');
    setReminder(toLocalInput(recordatorioAt));
  }, [status, recordatorioAt]);

  async function save() {
    if (!db) return;
    setSaving(true);
    try {
      const by = profile?.displayName || profile?.email || 'equipo';
      const extra: MipNote[] = [];
      if (nextStatus !== (status || 'nueva')) {
        extra.push({
          text: `Estado: ${STATUS_LABELS[(status || 'nueva') as MipOpportunityStatus] || status} → ${STATUS_LABELS[nextStatus as MipOpportunityStatus] || nextStatus}`,
          at: new Date().toISOString(),
          by,
        });
      }
      if (note.trim()) {
        extra.push({ text: note.trim().slice(0, 2000), at: new Date().toISOString(), by });
      }
      await updateDoc(doc(db, collectionName, id), {
        status: nextStatus,
        recordatorioAt: reminder ? new Date(reminder).toISOString() : '',
        notas: [...(notas || []), ...extra],
        updatedAt: serverTimestamp(),
        ...(nextStatus === 'contactado' && status !== 'contactado' ? { contactadoAt: serverTimestamp() } : {}),
      });
      setNote('');
      toast({ title: 'Seguimiento actualizado' });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'No se pudo guardar el seguimiento' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="mip-status">Estado</Label>
          <select
            id="mip-status"
            className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            value={nextStatus}
            onChange={(e) => setNextStatus(e.target.value)}
          >
            {STATUS_ORDER.map((value) => (
              <option key={value} value={value}>
                {STATUS_LABELS[value]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="mip-reminder">Recordatorio</Label>
          <input
            id="mip-reminder"
            type="datetime-local"
            className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            value={reminder}
            onChange={(e) => setReminder(e.target.value)}
          />
        </div>
      </div>
      <div>
        <Label htmlFor="mip-note">Nota interna</Label>
        <Textarea
          id="mip-note"
          className="mt-1.5"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Qué se habló, qué falta, próximo paso. No compartir fuera del equipo."
        />
      </div>
      <Button type="button" onClick={save} disabled={saving}>
        {saving ? 'Guardando…' : 'Guardar seguimiento'}
      </Button>
      {(notas || []).length > 0 && (
        <ul className="space-y-3 border-t border-border pt-4">
          {[...(notas || [])].reverse().map((item, index) => (
            <li key={`${item.at}-${index}`} className="text-sm">
              <p className="whitespace-pre-wrap">{item.text}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {item.by || 'equipo'}
                {item.at ? ` · ${new Date(item.at).toLocaleString('es-AR')}` : ''}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function MipAttachments({ files }: { files?: MipAttachment[] }) {
  const storage = useStorage();
  const { toast } = useToast();
  const [loadingPath, setLoadingPath] = useState<string | null>(null);

  if (!files || files.length === 0) {
    return <p className="text-sm text-muted-foreground">Sin adjuntos.</p>;
  }

  async function openFile(file: MipAttachment) {
    if (!file.path || !storage) {
      toast({
        variant: 'destructive',
        title: 'Este archivo no quedó guardado',
        description: file.name,
      });
      return;
    }
    setLoadingPath(file.path);
    try {
      const url = await getDownloadURL(ref(storage, file.path));
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'No se pudo abrir el archivo' });
    } finally {
      setLoadingPath(null);
    }
  }

  return (
    <ul className="space-y-2">
      {files.map((file) => (
        <li key={`${file.path || file.name}-${file.size}`} className="flex items-center justify-between gap-3 text-sm">
          <span>
            {file.name} <span className="text-muted-foreground">({formatFileSize(file.size)})</span>
            {!file.path && <span className="ml-2 text-xs text-destructive">solo nombre, no hay archivo</span>}
          </span>
          {file.path && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={loadingPath === file.path}
              onClick={() => openFile(file)}
            >
              {loadingPath === file.path ? 'Abriendo…' : 'Abrir'}
            </Button>
          )}
        </li>
      ))}
    </ul>
  );
}

export function MipContactLinks({ telefono, email, nombre }: { telefono?: string; email?: string; nombre?: string }) {
  const digits = telefono ? whatsappDigits(telefono) : '';
  const wa = digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(
        `Hola${nombre ? ` ${nombre.split(' ')[0]}` : ''}, te escribimos de MEPROCENT INDUSTRIAL PARTNERS por la consulta que nos enviaste.`,
      )}`
    : null;

  return (
    <div className="flex flex-wrap gap-2">
      {telefono && (
        <Button asChild variant="outline" size="sm">
          <a href={`tel:${telefono}`}>Llamar</a>
        </Button>
      )}
      {wa && (
        <Button asChild variant="outline" size="sm">
          <a href={wa} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </Button>
      )}
      {email && (
        <Button asChild variant="outline" size="sm">
          <a href={`mailto:${email}`}>Correo</a>
        </Button>
      )}
    </div>
  );
}
