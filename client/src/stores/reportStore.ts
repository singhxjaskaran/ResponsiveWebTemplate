import { create } from 'zustand';
import { Report, Evidence, Clause } from '@shared/schema';

interface ReportStore {
  report: Report | null;
  selectedClause: Clause | null;
  evidenceDrawerOpen: boolean;
  sideNavOpen: boolean;
  activeSection: string;
  
  setReport: (report: Report) => void;
  setSelectedClause: (clause: Clause | null) => void;
  setEvidenceDrawerOpen: (open: boolean) => void;
  setSideNavOpen: (open: boolean) => void;
  setActiveSection: (section: string) => void;
}

export const useReportStore = create<ReportStore>((set) => ({
  report: null,
  selectedClause: null,
  evidenceDrawerOpen: false,
  sideNavOpen: false,
  activeSection: 'executive',
  
  setReport: (report) => set({ report }),
  setSelectedClause: (clause) => set({ selectedClause: clause }),
  setEvidenceDrawerOpen: (open) => set({ evidenceDrawerOpen: open }),
  setSideNavOpen: (open) => set({ sideNavOpen: open }),
  setActiveSection: (section) => set({ activeSection: section }),
}));
