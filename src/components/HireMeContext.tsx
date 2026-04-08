"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface HireMeContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const HireMeContext = createContext<HireMeContextType | undefined>(undefined);

export function HireMeProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <HireMeContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </HireMeContext.Provider>
  );
}

export function useHireMe() {
  const context = useContext(HireMeContext);
  if (!context) {
    throw new Error("useHireMe must be used within a HireMeProvider");
  }
  return context;
}
