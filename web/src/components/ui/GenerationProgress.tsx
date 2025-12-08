"use client";

import { Loader2 } from "lucide-react";

interface GenerationProgressProps {
    isGenerating: boolean;
    message?: string;
}

export function GenerationProgress({ isGenerating, message = "A gerar post..." }: GenerationProgressProps) {
    if (!isGenerating) return null;

    return (
        <div className="rounded-2xl bg-primary/10 border border-primary/20 p-4 flex items-center gap-3">
            <Loader2 className="h-5 w-5 text-primary animate-spin" />
            <div className="flex-1">
                <p className="text-sm font-medium text-white">{message}</p>
                <p className="text-xs text-text-muted">Podes navegar para outros ecrãs enquanto esperas.</p>
            </div>
        </div>
    );
}
