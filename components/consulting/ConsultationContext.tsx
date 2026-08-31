"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export interface ConsultationState {
  serviceSlug: string | null;
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  preferredContact: "Email" | "Phone" | "WhatsApp" | "";
  howHeard: string;
  companyName: string;
  industry: string;
  companySize: string;
  businessLocation: string;
  challenges: string;
  goals: string;
}

const initialState: ConsultationState = {
  serviceSlug: null,
  fullName: "",
  jobTitle: "",
  email: "",
  phone: "",
  preferredContact: "",
  howHeard: "",
  companyName: "",
  industry: "",
  companySize: "",
  businessLocation: "",
  challenges: "",
  goals: "",
};

interface ConsultationContextValue {
  state: ConsultationState;
  update: (patch: Partial<ConsultationState>) => void;
  reset: () => void;
  referenceNumber: string | null;
  submit: () => string;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ConsultationState>(initialState);
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);

  function update(patch: Partial<ConsultationState>) {
    setState((s) => ({ ...s, ...patch }));
  }

  function reset() {
    setState(initialState);
    setReferenceNumber(null);
  }

  // Generates a reference number and (in a real backend) would create the
  // consultation request record. Persistence lands with the CRM build —
  // for now the reference is enough to give the person something concrete
  // to quote when they follow up.
  function submit(): string {
    const ref = `ELJ-CON-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 8999)}`;
    setReferenceNumber(ref);
    return ref;
  }

  return (
    <ConsultationContext.Provider value={{ state, update, reset, referenceNumber, submit }}>
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) throw new Error("useConsultation must be used within ConsultationProvider");
  return ctx;
}
