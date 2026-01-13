import { create } from "zustand";

export type LogCategory = "ui" | "net" | "sys";

export interface LogEntry {
  id: string;
  category: LogCategory;
  message: string;
}

interface TerminalState {
  logs: LogEntry[];
  addLog: (category: LogCategory, message: string) => void;
  runTrace: (traceName: string) => void;
}

// OSI / Network / UI Layers
const TRACES: Record<
  string,
  Array<{ cat: LogCategory; msg: string; delay: number }>
> = {
  init: [
    { cat: "sys", msg: "> ESTABLISHING CONNECTION...", delay: 0 },
    {
      cat: "net",
      msg: "> [TCP] Handshake SYN/ACK received (14ms)",
      delay: 300,
    },
    {
      cat: "net",
      msg: "> [HTTP] GET /portfolio/samantha-tamburri 200 OK",
      delay: 600,
    },
    {
      cat: "sys",
      msg: "> [RUNTIME] Hydrating React Virtual DOM...",
      delay: 900,
    },
    { cat: "ui", msg: "> UI Layer Mounted. Welcome, Recruiter.", delay: 1400 },
  ],
  contact: [
    { cat: "ui", msg: "> [USER] Clicked: 'Get In Touch'", delay: 0 },
    { cat: "sys", msg: "> [INTENT] Resolving mailto: protocol", delay: 100 },
    { cat: "net", msg: "> [OS] Opening default mail client...", delay: 400 },
  ],
};

export const useTerminalStore = create<TerminalState>((set, get) => ({
  logs: [],

  addLog: (category, message) => {
    const newLog = {
      id: Math.random().toString(36).substr(2, 9),
      category,
      message,
    };
    set((state) => ({ logs: [...state.logs, newLog].slice(-8) }));
  },

  runTrace: (traceName) => {
    const trace = TRACES[traceName];
    if (!trace) return;

    trace.forEach((step) => {
      setTimeout(() => {
        get().addLog(step.cat, step.msg);
      }, step.delay);
    });
  },
}));
