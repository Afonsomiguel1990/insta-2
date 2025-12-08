"use client";

import { useAuth } from "@/hooks/useAuth";
import { CreditsDisplay } from "@/components/ui/CreditsDisplay";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { firebaseAuth } from "@/lib/firebase/client";
import { PageTransition } from "@/components/ui/PageTransition";

// Credit Packages configuration
const CREDIT_PACKAGES = [
    { id: "starter", credits: 50, price: "R$ 9,90", icon: "shopping_bag", color: "bg-blue-500/20 text-blue-400" },
    { id: "popular", credits: 150, price: "R$ 24,90", icon: "star", color: "bg-blue-600/20 text-blue-400", popular: true },
    { id: "pro", credits: 500, price: "R$ 79,90", icon: "verified", color: "bg-blue-700/20 text-blue-400", bestOffer: true },
];

export default function DashboardPage() {
    const { user, signOut } = useAuth();
    const [credits, setCredits] = useState<number | null>(null);

    // Fetch credits logic (duplicated from CreditsDisplay for now, cleaner to extract later)
    useEffect(() => {
        const fetchCredits = async () => {
            if (!user) return;
            try {
                const token = await user.getIdToken();
                const res = await fetch("/api/credits", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (res.ok) {
                    const data = await res.json();
                    setCredits(data.credits);
                }
            } catch (error) {
                console.error("Failed to fetch credits:", error);
            }
        };
        fetchCredits();
    }, [user]);

    return (
        <PageTransition className="flex flex-col min-h-screen bg-background-dark font-display text-white pb-20">
            {/* Header */}
            <header className="flex items-center justify-between p-6">
                <div>
                    <p className="text-gray-400 text-sm">Olá,</p>
                    <p className="font-bold text-lg">{user?.displayName || "Usuário"}!</p>
                </div>
                <div className="flex items-center gap-4">
                    <h1 className="text-lg font-bold">Dashboard</h1>
                </div>
                <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                    {user?.photoURL ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={user.photoURL} alt="User" className="w-full h-full object-cover" />
                    ) : (
                        <span className="material-symbols-outlined">person</span>
                    )}
                </button>
            </header>

            <main className="flex-1 px-4 space-y-6">
                {/* Credits Card */}
                <div className="bg-[#1A1A22] rounded-3xl p-8 text-center border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                    <p className="text-gray-400 text-sm mb-2">Créditos Disponíveis</p>
                    <h2 className="text-6xl font-bold text-white mb-4 tracking-tighter">
                        {credits !== null ? credits : "..."}
                    </h2>
                    <p className="text-gray-500 text-xs mb-0">
                        Um crédito permite aprimorar uma imagem.
                    </p>
                </div>

                {/* CTA Button */}
                <button className="w-full h-14 bg-[#3B82F6] hover:bg-blue-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20">
                    Comprar Mais Créditos
                </button>

                {/* Packages List */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold pl-1">Recarregue seus Créditos</h3>

                    <div className="space-y-3">
                        {CREDIT_PACKAGES.map((pkg) => (
                            <div key={pkg.id} className={`group relative bg-[#1A1A22] rounded-2xl p-4 flex items-center gap-4 border ${pkg.popular ? 'border-blue-500/50' : 'border-white/5'} transition-all hover:bg-[#25252E]`}>
                                {/* Badge */}
                                {pkg.popular && (
                                    <div className="absolute -top-3 right-4 bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                                        Mais Popular
                                    </div>
                                )}
                                {pkg.bestOffer && (
                                    <div className="absolute -top-3 right-4 bg-yellow-500 text-black text-[10px] font-bold px-3 py-1 rounded-full">
                                        Melhor Oferta
                                    </div>
                                )}

                                <div className={`w-12 h-12 rounded-xl ${pkg.color} flex items-center justify-center`}>
                                    <span className="material-symbols-outlined">{pkg.icon}</span>
                                </div>

                                <div className="flex-1">
                                    <h4 className="font-bold text-white">{pkg.credits} Créditos</h4>
                                    <p className="text-gray-400 text-sm">{pkg.price}</p>
                                </div>

                                <div className="text-gray-500">
                                    <span className="material-symbols-outlined">chevron_right</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 bg-[#0F0F13] border-t border-white/5 px-6 py-3 flex justify-between items-center z-50">
                <Link href="/dashboard" className="flex flex-col items-center gap-1 text-blue-500">
                    <span className="material-symbols-outlined filled">home</span>
                    <span className="text-[10px] font-medium">Início</span>
                </Link>
                <Link href="/enhance" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    <span className="text-[10px] font-medium">Aprimorar</span>
                </Link>
                <Link href="/history" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">history</span>
                    <span className="text-[10px] font-medium">Histórico</span>
                </Link>
                <Link href="/settings" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">settings</span>
                    <span className="text-[10px] font-medium">Ajustes</span>
                </Link>
            </nav>
        </PageTransition>
    );
}
