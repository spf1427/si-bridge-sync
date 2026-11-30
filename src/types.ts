export type FactType = 'pricing' | 'status' | 'platform' | 'stable';

export type LineHealth = 'valid' | 'unconfirmed' | 'invalid';

export interface StateLine {
  lineNumber: number;
  section: string;
  rawLine: string;
  content: string;
  date: string | null;
  by: string | null;
  source: string | null;
  checkBy: string | null;
  health: LineHealth;
  isListItem: boolean;
}

export interface StateSection {
  title: string;
  lines: StateLine[];
}

export interface HandoffSession {
  heading: string;
  date: string;
  si: string;
  items: string[];
}

export interface TaskItem {
  slug: string;
  filename: string;
  folder: 'inbox' | 'done';
  title: string;
  from: string;
  ask?: string;
  due?: string;
  status?: string;
  done_by?: string;
  done_on?: string;
  body: string;
  raw: string;
}

export interface WorkspaceData {
  todayRegina: string;
  state: {
    sections: StateSection[];
    raw: string;
    counts: {
      total: number;
      valid: number;
      unconfirmed: number;
      invalid: number;
    };
  };
  handoff: {
    sessions: HandoffSession[];
    raw: string;
  };
  tasks: {
    inbox: TaskItem[];
    done: TaskItem[];
  };
  docs: {
    agents: string;
    setup: string;
    security: string;
    siInstructions: string;
    readme: string;
    setupVersion: string;
    siTemplateBlock: string;
  };
}
