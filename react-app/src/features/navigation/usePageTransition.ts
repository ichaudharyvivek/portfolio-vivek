import { useContext } from "react";

import { TransitionContext, type TransitionContextValue } from "./TransitionContext";

export function usePageTransition(): TransitionContextValue | null {
    const ctx = useContext(TransitionContext);
    if (ctx === null) {
        throw new Error('usePageTransition must be used within a TransitionProvider');
    }

    return ctx;
}
