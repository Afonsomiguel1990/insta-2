"use client";

import { useAuth } from "@/hooks/useAuth";
import { BackButton } from "@/components/ui/BackButton";
import Link from "next/link";
import { PageTransition } from "@/components/ui/PageTransition";

export default function SettingsPage() {
    const { user, signOut } = useAuth();

    return (
        <PageTransition className="flex flex-col min-h-screen bg-background-dark font-display text-white pb-20">
            <header className="sticky top-0 z-10 flex items-center justify-between bg-background-dark/80 p-4 pb-2 backdrop-blur-sm">
                <div className="flex size-12 shrink-0 items-center justify-start">
                    <BackButton href="/dashboard" />
                </div>
                <h1 className="flex-1 text-center text-lg font-bold">Ajustes</h1>
                <div className="size-12 shrink-0"></div>
            </header>

            <main className="flex-1 p-4 space-y-4">
                {/* Profile Section */}
                <div className="bg-[#1A1A22] rounded-2xl p-4 flex items-center gap-4 border border-white/5">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                        {user?.photoURL ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={user.photoURL} alt="User" className="w-full h-full object-cover" />
                        ) : (
                            <span className="material-symbols-outlined text-xl">person</span>
                        )}
                    </div>
                    <div>
                        <p className="font-bold">{user?.displayName || "Usuário"}</p>
                        <p className="text-xs text-gray-400">{user?.email}</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                    <button className="w-full bg-[#1A1A22] p-4 rounded-xl flex items-center justify-between hover:bg-[#25252E] transition-colors border border-white/5">
                        <span className="text-sm font-medium">Termos de Serviço</span>
                        <span className="material-symbols-outlined text-gray-500">chevron_right</span>
                    </button>
                    <button className="w-full bg-[#1A1A22] p-4 rounded-xl flex items-center justify-between hover:bg-[#25252E] transition-colors border border-white/5">
                        <span className="text-sm font-medium">Política de Privacidade</span>
                        <span className="material-symbols-outlined text-gray-500">chevron_right</span>
                    </button>
                </div>

                <button
                    onClick={() => signOut()}
                    className="w-full mt-8 bg-red-500/10 text-red-500 p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors"
                >
                    <span className="material-symbols-outlined">logout</span>
                    Sair da Conta
                </button>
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
                <Link href="/history" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">history</span>
                    <span className="text-[10px] font-medium">Histórico</span>
                </Link>
                <Link href="/settings" className="flex flex-col items-center gap-1 text-blue-500">
                    <span className="material-symbols-outlined filled">settings</span>
                    <span className="text-[10px] font-medium">Ajustes</span>
                </Link>
            </nav>
        </PageTransition>
    );
}
