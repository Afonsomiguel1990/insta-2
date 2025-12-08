"use client";

import { Dialog, DialogClose, DialogHeader, DialogTitle, DialogDescription } from "./Dialog";
import { useState } from "react";

interface GuideModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const STEPS = [
    {
        title: "Iluminação é tudo",
        description: "Evite sombras duras. Use luz natural ou iluminação suave para garantir que os detalhes do produto fiquem visíveis.",
        icon: "light_mode"
    },
    {
        title: "Enquadramento",
        description: "Centralize o objeto e deixe uma margem de segurança ao redor. Não corte partes importantes do produto.",
        icon: "crop_free"
    },
    {
        title: "Fundo Limpo",
        description: "Prefira fundos neutros e sem muitos elementos distraindo a atenção do objeto principal.",
        icon: "wallpaper"
    }
];

export function GuideModal({ open, onOpenChange }: GuideModalProps) {
    const [step, setStep] = useState(0);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogClose onClick={() => onOpenChange(false)} />

            <DialogHeader>
                <DialogTitle>Dicas para o melhor resultado</DialogTitle>
                <DialogDescription>Siga estes passos simples para ter uma imagem incrível.</DialogDescription>
            </DialogHeader>

            <div className="py-6">
                {/* Step Indicators */}
                <div className="flex justify-center gap-2 mb-8">
                    {STEPS.map((_, i) => (
                        <div
                            key={i}
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${i === step
                                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                                : "bg-slate-100 dark:bg-white/10 text-slate-400"
                                }`}
                        >
                            {i + 1}
                        </div>
                    ))}
                </div>

                {/* Content */}
                <div className="text-center space-y-4 min-h-[160px]">
                    <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-500 mx-auto flex items-center justify-center mb-4">
                        <span className="material-symbols-outlined text-3xl">{STEPS[step].icon}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{STEPS[step].title}</h3>
                    <p className="text-slate-500 dark:text-gray-400 leading-relaxed text-sm">
                        {STEPS[step].description}
                    </p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-4">
                {step > 0 && (
                    <button
                        onClick={() => setStep(step - 1)}
                        className="flex-1 py-3 px-4 rounded-xl font-bold bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                    >
                        Anterior
                    </button>
                )}
                <button
                    onClick={() => {
                        if (step < STEPS.length - 1) {
                            setStep(step + 1);
                        } else {
                            onOpenChange(false);
                        }
                    }}
                    className="flex-1 py-3 px-4 rounded-xl font-bold bg-blue-500 text-white hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                >
                    {step < STEPS.length - 1 ? "Próximo" : "Começar"}
                </button>
            </div>
        </Dialog>
    );
}
