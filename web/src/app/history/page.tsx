"use client";

import { useAuth } from "@/hooks/useAuth";
import { BackButton } from "@/components/ui/BackButton";
import { useEffect, useState } from "react";
import { firebaseAuth, firestore as firebaseDb } from "@/lib/firebase/client";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import Link from "next/link";
import { PageTransition } from "@/components/ui/PageTransition";

type Generation = {
    id: string;
    imageUrl: string;
    sector: string;
    style: string;
    createdAt: string;
};

export default function HistoryPage() {
    const { user, signOut } = useAuth();
    const [generations, setGenerations] = useState<Generation[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            // Wait for user auth to be ready
            if (!user) {
                if (user === null) setLoading(false);
                return;
            }

            try {
                const q = query(
                    collection(firebaseDb, "users", user.uid, "generations"),
                    orderBy("createdAt", "desc")
                );
                const querySnapshot = await getDocs(q);
                const data = querySnapshot.docs.map(doc => doc.data() as Generation);
                setGenerations(data);
            } catch (error) {
                console.error("Error fetching history:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user !== undefined) {
            fetchHistory();
        }
    }, [user]);

    return (
        <PageTransition className="flex flex-col min-h-screen bg-background-dark font-display text-white pb-20">
            <header className="sticky top-0 z-10 flex items-center justify-between bg-background-dark/80 p-4 pb-2 backdrop-blur-sm">
                <div className="flex size-12 shrink-0 items-center justify-start">
                    <BackButton href="/dashboard" />
                </div>
                <h1 className="flex-1 text-center text-lg font-bold">Histórico</h1>
                <div className="size-12 shrink-0"></div>
            </header>

            <main className="flex-1 p-4">
                {loading ? (
                    <div className="flex justify-center p-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                    </div>
                ) : generations.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-center">
                        <span className="material-symbols-outlined text-4xl text-gray-600 mb-2">image_search</span>
                        <p className="text-gray-400">Ainda não tens imagens guardadas.</p>
                        <Link href="/enhance" className="text-blue-400 mt-2 text-sm font-bold">Começar a criar</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4">
                        {generations.map((gen) => (
                            <div key={gen.id} className="relative aspect-[3/4] rounded-xl overflow-hidden bg-white/5 border border-white/10 group">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={gen.imageUrl} alt={gen.sector} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                                    <p className="text-xs font-medium capitalize">{gen.sector} • {gen.style}</p>
                                    <p className="text-[10px] text-gray-400">{new Date(gen.createdAt).toLocaleDateString()}</p>
                                    <a href={gen.imageUrl} download target="_blank" className="mt-2 bg-white/20 text-center py-1 rounded text-xs font-bold hover:bg-white/30">Download</a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Bottom Nav */}
            <nav className="fixed bottom-0 left-0 right-0 bg-[#0F0F13] border-t border-white/5 px-6 py-3 flex justify-between items-center z-50">
                <Link href="/dashboard" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">home</span>
                    <span className="text-[10px] font-medium">Início</span>
                </Link>
                <Link href="/enhance" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    <span className="text-[10px] font-medium">Aprimorar</span>
                </Link>
                <Link href="/history" className="flex flex-col items-center gap-1 text-blue-500">
                    <span className="material-symbols-outlined filled">history</span>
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
