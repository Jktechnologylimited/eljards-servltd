"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export interface AssessmentState {
  customerType: "residential" | "business" | null;
  location: string;
  appliances: string[];
  dailyUsageKwh: number | null;
  backupDuration: string;
  budgetRange: string;
  systemType: string;
}

const initialState: AssessmentState = {
  customerType: null,
  location: "",
  appliances: [],
  dailyUsageKwh: null,
  backupDuration: "",
  budgetRange: "",
  systemType: "",
};

interface AssessmentContextValue {
  state: AssessmentState;
  update: (patch: Partial<AssessmentState>) => void;
  reset: () => void;
}

const AssessmentContext = createContext<AssessmentContextValue | null>(null);

// Lives in app/solar-assessment/layout.tsx, which stays mounted across
// client-side navigation between the wizard's steps — so plain React
// state here is enough to carry answers from Start through to Results
// without needing a backend (that lands with real Solar Assessment
// persistence in Build 05).
export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AssessmentState>(initialState);

  function update(patch: Partial<AssessmentState>) {
    setState((s) => ({ ...s, ...patch }));
  }

  function reset() {
    setState(initialState);
  }

  return (
    <AssessmentContext.Provider value={{ state, update, reset }}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const ctx = useContext(AssessmentContext);
  if (!ctx) {
    throw new Error("useAssessment must be used within AssessmentProvider");
  }
  return ctx;
}
