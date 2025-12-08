"use client";

import * as React from "react";
import { X } from "lucide-react";

interface DialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    children: React.ReactNode;
}

export function Dialog({ open, onOpenChange: _onOpenChange, children }: DialogProps) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in-0 duration-200">
            <div className="relative w-full max-w-md bg-white dark:bg-[#1A1A22] rounded-3xl p-6 shadow-xl animate-in zoom-in-95 duration-200">
                {children}
            </div>
        </div>
    );
}

export function DialogHeader({ children }: { children: React.ReactNode }) {
    return <div className="mb-4 text-center">{children}</div>;
}

export function DialogTitle({ children }: { children: React.ReactNode }) {
    return <h2 className="text-xl font-bold tracking-tight mb-2 text-slate-900 dark:text-white">{children}</h2>;
}

export function DialogDescription({ children }: { children: React.ReactNode }) {
    return <p className="text-sm text-slate-500 dark:text-gray-400">{children}</p>;
}

export function DialogClose({ onClick }: { onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="absolute right-4 top-4 rounded-full bg-slate-100 dark:bg-white/10 p-2 opacity-70 transition-opacity hover:opacity-100"
        >
            <X className="h-4 w-4 text-slate-900 dark:text-white" />
            <span className="sr-only">Close</span>
        </button>
    );
}
