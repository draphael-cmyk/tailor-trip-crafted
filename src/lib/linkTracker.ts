export type PitchStatus =
  | 'para_enviar'
  | 'enviado'
  | 'publicado'
  | 'link_conquistado'
  | 'recusado';

export const PITCH_STATUS_LABELS: Record<PitchStatus, string> = {
  para_enviar: 'Para enviar',
  enviado: 'Enviado',
  publicado: 'Publicado (sem link)',
  link_conquistado: 'Link conquistado',
  recusado: 'Recusado / sem resposta',
};

export interface Pitch {
  id: string;
  createdAt: string; // ISO date
  platform: string;
  outlet: string;
  topic: string;
  deadline: string;
  status: PitchStatus;
  linkUrl: string;
  notes: string;
}

export interface SourceStatus {
  signedUp: boolean;
  notes: string;
}

export interface TrackerState {
  version: 1;
  sourceStatus: Record<string, SourceStatus>;
  pitches: Pitch[];
}

export const TRACKER_STORAGE_KEY = 'vh-link-tracker-v1';

export const EMPTY_STATE: TrackerState = {
  version: 1,
  sourceStatus: {},
  pitches: [],
};

export function parseTrackerState(raw: string | null): TrackerState {
  if (!raw) return EMPTY_STATE;
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return EMPTY_STATE;
    return {
      version: 1,
      sourceStatus:
        data.sourceStatus && typeof data.sourceStatus === 'object'
          ? data.sourceStatus
          : {},
      pitches: Array.isArray(data.pitches) ? data.pitches : [],
    };
  } catch {
    return EMPTY_STATE;
  }
}

export function loadTrackerState(): TrackerState {
  return parseTrackerState(localStorage.getItem(TRACKER_STORAGE_KEY));
}

export function saveTrackerState(state: TrackerState): void {
  localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(state));
}

export interface TrackerStats {
  totalPitches: number;
  sent: number;
  linksWon: number;
  conversionRate: number | null; // links conquistados / pitches enviados
}

export function computeStats(pitches: Pitch[]): TrackerStats {
  const sent = pitches.filter((p) => p.status !== 'para_enviar').length;
  const linksWon = pitches.filter((p) => p.status === 'link_conquistado').length;
  return {
    totalPitches: pitches.length,
    sent,
    linksWon,
    conversionRate: sent > 0 ? linksWon / sent : null,
  };
}
