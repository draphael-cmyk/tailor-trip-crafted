import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Plus, Trash2, Download, Upload, Link2 } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import {
  LINK_BUILDING_SOURCES,
  LinkBuildingSource,
  SourceCategory,
} from '@/data/linkBuildingSources';
import {
  Pitch,
  PitchStatus,
  PITCH_STATUS_LABELS,
  TrackerState,
  computeStats,
  loadTrackerState,
  parseTrackerState,
  saveTrackerState,
} from '@/lib/linkTracker';

const CATEGORY_LABELS: Record<SourceCategory, string> = {
  consultas: 'Consultas de jornalistas',
  viagem: 'Nicho de viagem',
  social: 'Redes sociais',
};

const COST_BADGE_VARIANT: Record<LinkBuildingSource['cost'], string> = {
  gratuito: 'bg-emerald-100 text-emerald-800',
  freemium: 'bg-amber-100 text-amber-800',
  pago: 'bg-rose-100 text-rose-800',
};

const STATUS_BADGE_CLASS: Record<PitchStatus, string> = {
  para_enviar: 'bg-slate-100 text-slate-700',
  enviado: 'bg-sky-100 text-sky-800',
  publicado: 'bg-amber-100 text-amber-800',
  link_conquistado: 'bg-emerald-100 text-emerald-800',
  recusado: 'bg-rose-100 text-rose-800',
};

const NEW_PITCH: Omit<Pitch, 'id' | 'createdAt'> = {
  platform: '',
  outlet: '',
  topic: '',
  deadline: '',
  status: 'para_enviar',
  linkUrl: '',
  notes: '',
};

const LinkTracker: React.FC = () => {
  const [state, setState] = useState<TrackerState>(() => loadTrackerState());
  const [pitchDraft, setPitchDraft] = useState(NEW_PITCH);
  const [dialogOpen, setDialogOpen] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveTrackerState(state);
  }, [state]);

  const stats = useMemo(() => computeStats(state.pitches), [state.pitches]);

  const updateSourceStatus = (
    id: string,
    patch: Partial<{ signedUp: boolean; notes: string }>,
  ) => {
    setState((prev) => ({
      ...prev,
      sourceStatus: {
        ...prev.sourceStatus,
        [id]: { signedUp: false, notes: '', ...prev.sourceStatus[id], ...patch },
      },
    }));
  };

  const addPitch = () => {
    if (!pitchDraft.topic.trim()) {
      toast.error('Descreva o tema/pauta do pitch.');
      return;
    }
    const pitch: Pitch = {
      ...pitchDraft,
      id: `pitch-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, pitches: [pitch, ...prev.pitches] }));
    setPitchDraft(NEW_PITCH);
    setDialogOpen(false);
    toast.success('Pitch registrado.');
  };

  const updatePitch = (id: string, patch: Partial<Pitch>) => {
    setState((prev) => ({
      ...prev,
      pitches: prev.pitches.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const removePitch = (id: string) => {
    setState((prev) => ({
      ...prev,
      pitches: prev.pitches.filter((p) => p.id !== id),
    }));
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `link-tracker-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const imported = parseTrackerState(String(reader.result));
      if (!imported.pitches.length && !Object.keys(imported.sourceStatus).length) {
        toast.error('Arquivo inválido ou vazio.');
        return;
      }
      setState(imported);
      toast.success('Dados importados.');
    };
    reader.readAsText(file);
  };

  const categories: SourceCategory[] = ['consultas', 'viagem', 'social'];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-5xl px-4 py-10">
        <header className="mb-8">
          <div className="flex items-center gap-2 text-primary">
            <Link2 className="h-6 w-6" />
            <h1 className="font-serif text-3xl font-semibold">
              Rastreador de Link Building
            </h1>
          </div>
          <p className="mt-2 text-muted-foreground">
            Página interna (não aparece no menu do site). Acompanhe as plataformas de
            consultas de jornalistas — sucessoras do HARO — e cada pitch enviado, até o
            link ser conquistado. Os dados ficam salvos neste navegador; use
            Exportar/Importar para backup ou para trocar de máquina.
          </p>
        </header>

        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard label="Pitches registrados" value={String(stats.totalPitches)} />
          <StatCard label="Pitches enviados" value={String(stats.sent)} />
          <StatCard label="Links conquistados" value={String(stats.linksWon)} />
          <StatCard
            label="Taxa de conversão"
            value={
              stats.conversionRate === null
                ? '—'
                : `${Math.round(stats.conversionRate * 100)}%`
            }
          />
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={exportData}>
            <Download className="mr-2 h-4 w-4" /> Exportar dados
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => importInputRef.current?.click()}
          >
            <Upload className="mr-2 h-4 w-4" /> Importar dados
          </Button>
          <input
            ref={importInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) importData(file);
              e.target.value = '';
            }}
          />
        </div>

        <Tabs defaultValue="plataformas">
          <TabsList>
            <TabsTrigger value="plataformas">Plataformas</TabsTrigger>
            <TabsTrigger value="pitches">Pitches</TabsTrigger>
          </TabsList>

          <TabsContent value="plataformas" className="mt-6 space-y-8">
            {categories.map((category) => {
              const sources = LINK_BUILDING_SOURCES.filter(
                (s) => s.category === category,
              );
              if (!sources.length) return null;
              return (
                <section key={category}>
                  <h2 className="mb-3 font-serif text-xl font-semibold">
                    {CATEGORY_LABELS[category]}
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {sources.map((source) => {
                      const status = state.sourceStatus[source.id] ?? {
                        signedUp: false,
                        notes: '',
                      };
                      return (
                        <Card key={source.id}>
                          <CardHeader className="pb-3">
                            <div className="flex items-start justify-between gap-2">
                              <CardTitle className="text-base">
                                <a
                                  href={source.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 hover:text-primary"
                                >
                                  {source.name}
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              </CardTitle>
                              <Badge
                                className={`${COST_BADGE_VARIANT[source.cost]} shrink-0 capitalize hover:bg-inherit`}
                              >
                                {source.cost}
                              </Badge>
                            </div>
                            <CardDescription>
                              {source.region} · {source.costNote}
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <p className="text-sm text-muted-foreground">
                              {source.description}
                            </p>
                            <label className="flex items-center gap-2 text-sm font-medium">
                              <Checkbox
                                checked={status.signedUp}
                                onCheckedChange={(checked) =>
                                  updateSourceStatus(source.id, {
                                    signedUp: checked === true,
                                  })
                                }
                              />
                              Já me cadastrei
                            </label>
                            <Textarea
                              placeholder="Anotações (login usado, alertas configurados…)"
                              value={status.notes}
                              rows={2}
                              onChange={(e) =>
                                updateSourceStatus(source.id, {
                                  notes: e.target.value,
                                })
                              }
                            />
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </TabsContent>

          <TabsContent value="pitches" className="mt-6">
            <div className="mb-4 flex justify-end">
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" /> Novo pitch
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Registrar pitch</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="pitch-topic">Tema / pauta *</Label>
                      <Input
                        id="pitch-topic"
                        value={pitchDraft.topic}
                        onChange={(e) =>
                          setPitchDraft({ ...pitchDraft, topic: e.target.value })
                        }
                        placeholder='Ex.: "Melhores mercados de Natal na Alemanha"'
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="pitch-platform">Plataforma</Label>
                        <Select
                          value={pitchDraft.platform}
                          onValueChange={(v) =>
                            setPitchDraft({ ...pitchDraft, platform: v })
                          }
                        >
                          <SelectTrigger id="pitch-platform">
                            <SelectValue placeholder="Selecionar" />
                          </SelectTrigger>
                          <SelectContent>
                            {LINK_BUILDING_SOURCES.map((s) => (
                              <SelectItem key={s.id} value={s.name}>
                                {s.name}
                              </SelectItem>
                            ))}
                            <SelectItem value="Outra">Outra</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="pitch-outlet">Veículo / jornalista</Label>
                        <Input
                          id="pitch-outlet"
                          value={pitchDraft.outlet}
                          onChange={(e) =>
                            setPitchDraft({ ...pitchDraft, outlet: e.target.value })
                          }
                          placeholder="Ex.: Forbes Travel"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="pitch-deadline">Prazo do pedido</Label>
                      <Input
                        id="pitch-deadline"
                        type="date"
                        value={pitchDraft.deadline}
                        onChange={(e) =>
                          setPitchDraft({ ...pitchDraft, deadline: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="pitch-notes">Anotações</Label>
                      <Textarea
                        id="pitch-notes"
                        value={pitchDraft.notes}
                        rows={2}
                        onChange={(e) =>
                          setPitchDraft({ ...pitchDraft, notes: e.target.value })
                        }
                      />
                    </div>
                    <Button className="w-full" onClick={addPitch}>
                      Salvar pitch
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {state.pitches.length === 0 ? (
              <Card>
                <CardContent className="py-10 text-center text-muted-foreground">
                  Nenhum pitch registrado ainda. Quando responder a um pedido de
                  jornalista, registre aqui para acompanhar até o link sair.
                </CardContent>
              </Card>
            ) : (
              <div className="overflow-x-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tema</TableHead>
                      <TableHead>Plataforma</TableHead>
                      <TableHead>Veículo</TableHead>
                      <TableHead>Prazo</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Link</TableHead>
                      <TableHead />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.pitches.map((pitch) => (
                      <TableRow key={pitch.id}>
                        <TableCell className="max-w-[220px]">
                          <div className="font-medium">{pitch.topic}</div>
                          {pitch.notes && (
                            <div className="text-xs text-muted-foreground">
                              {pitch.notes}
                            </div>
                          )}
                        </TableCell>
                        <TableCell>{pitch.platform || '—'}</TableCell>
                        <TableCell>{pitch.outlet || '—'}</TableCell>
                        <TableCell>{pitch.deadline || '—'}</TableCell>
                        <TableCell>
                          <Select
                            value={pitch.status}
                            onValueChange={(v) =>
                              updatePitch(pitch.id, { status: v as PitchStatus })
                            }
                          >
                            <SelectTrigger className="h-8 w-[180px]">
                              <SelectValue>
                                <Badge
                                  className={`${STATUS_BADGE_CLASS[pitch.status]} hover:bg-inherit`}
                                >
                                  {PITCH_STATUS_LABELS[pitch.status]}
                                </Badge>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {(
                                Object.keys(PITCH_STATUS_LABELS) as PitchStatus[]
                              ).map((s) => (
                                <SelectItem key={s} value={s}>
                                  {PITCH_STATUS_LABELS[s]}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          {pitch.status === 'link_conquistado' ||
                          pitch.status === 'publicado' ? (
                            <Input
                              className="h-8 w-[160px]"
                              placeholder="URL do artigo"
                              value={pitch.linkUrl}
                              onChange={(e) =>
                                updatePitch(pitch.id, { linkUrl: e.target.value })
                              }
                            />
                          ) : (
                            '—'
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => removePitch(pitch.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <Card>
    <CardContent className="pt-6">
      <div className="text-2xl font-semibold">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </CardContent>
  </Card>
);

export default LinkTracker;
