import { createContext } from "react";

export interface TransitionContextValue {
  isActive: boolean;
  navigateWithTransition: (to: string) => void;
}

export const TransitionContext = createContext<TransitionContextValue | null>(null);

