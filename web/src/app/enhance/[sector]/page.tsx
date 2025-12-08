"use client";

import { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { BackButton } from "@/components/ui/BackButton";
import { CreditsDisplay } from "@/components/ui/CreditsDisplay";
import { useAuth } from "@/hooks/useAuth";
import { GuideModal } from "@/components/ui/GuideModal";
import { PageTransition } from "@/components/ui/PageTransition";

// Mock styles based on the HTML
const styles = [
    { id: "hd_enhance", label: "Realce HD", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1cfZknmuuMcMyL66bRSyiihC9USWQSnDvxa15Uy0NpGEzXVA6CX_rX3bivsAI3gViYMIKwjGyujWXAt6nwkudj0jbEAORLDXusyrzghhWKv0R-KqM1CXlntjGxwxUT6c5aFVbSRjKdTnAkABACMjLRkwWOWGekpGv2nvwboNFy4yc4vrg4bEarpOhMxD1uXH3vQ2umyM2dSKnwizuBkD3aBrIljEczgJgy9U77TVR4Ie9B768ocLpvaqUky3vIrq1ZWuOYb05N_U" },
    { id: "vivid_colors", label: "Cores Vivas", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKFm8ZwhaOmVFXbe12-XNAhRFPEGiDtABDAKsloRSnnGFepiuYJTxZzo0dAK3T6SpvvWOQEkrPNn0_xPfN8lFoJb5WVCIgUh8VXKkIuGWRHlFKdTdMgD5Z8WuEHEPZTPuFXJaPW_1Qdb2vwVE0GaIeMXnHY0Kl3Vx17gv0XxIQLIL89zHxuHHUNrxwoHaL3CyyTbhokttAVpL7uqcYRySp4E6v8fmqaDN3iRHFxgZCQTeDSb5lIkdJRxI84JLTL89POlu4cnuwclQ" },
    { id: "smart_focus", label: "Foco Inteligente", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9iZOAjpqmwnCUymTeSdP4te_WfYytn7tEwSozBVDqgbK6tCHFw6jRQlck0zzXgaLxPgkktJSwijI1aUNYKFisKstsKTPeKPXssYKk8U4-HdQU38wAqcpUvV-0yRfd1A4kXvVSoNcJV9QcWE-0vZ5BbWI79XnWXNA4q4s9IKcErziH97gvb3H1lxmiyPCuTCpC6PxFYZD4_tf4bNUIQ7jtqkrOrTMOdJ8pTpAWIFXuksb5USvLe7gUucvEGDkkUQInidtU-zhaQ2U" },
    { id: "night_mode", label: "Modo Noturno", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCECMtXJWOLAylTG3q_czhjvlBDtpLh_4ZxmJVUe4rCRxl4iwaE1mcKmIsPqbrCbP0eF2gXh0wohdHLFI5uycOBSdZutLkttWpDp3PyFlPvQu9j3Hg-mhJXJSb6rneB1oEHs4nkxrtzcOVVKOSbPWy0m01HeXnFnQqi1WailbhEjoCg0aqQoaJ9AROoEY3PQZwpwk8t6wSB-CI82PhDvtCoEXbmGgwcAxpXcN1783sYHxsqkYIT5tq1v41tQY8n1pKU7L520LGVE8w" },
];

export default function EnhanceUploadPage() {
    const params = useParams();
    const router = useRouter();
    const sector = params.sector as string;
    const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const [showGuide, setShowGuide] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const hasSeenGuide = localStorage.getItem("hasSeenGuide");
        if (!hasSeenGuide) {
            setShowGuide(true);
            localStorage.setItem("hasSeenGuide", "true");
        }
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            const url = URL.createObjectURL(selectedFile);
            setPreviewUrl(url);
            setResultUrl(null); // Reset result on new file
        }
    };

    const convertToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
        });
    };

    const handleEnhance = async () => {
        if (!file || !selectedStyle) return;

        setIsProcessing(true);
        try {
            const base64 = await convertToBase64(file);

            // Get Firebase Token if logged in
            // const token = await user?.getIdToken(); 
            // For now, we rely on the backend handling the "no token" case as Trial.
            // If we have useAuth, we should use it.
            // import { firebaseAuth } from "@/lib/firebase/client";
            // const user = firebaseAuth.currentUser;
            // const token = user ? await user.getIdToken() : "";

            const res = await fetch("/api/enhance", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // "Authorization": token ? `Bearer ${token}` : ""
                },
                body: JSON.stringify({
                    image: base64,
                    sector,
                    style: selectedStyle
                })
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || "Falha ao melhorar imagem");
            }

            const data = await res.json();
            setResultUrl(data.enhancedUrl);

        } catch (error) {
            console.error("Erro:", error);
            alert("Ocorreu um erro ao processar a imagem.");
        } finally {
            setIsProcessing(false);
        }
    };

    if (resultUrl) {
        return (
            <PageTransition className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display">
                <header className="flex shrink-0 items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
                    <div className="flex size-10 shrink-0 items-center justify-center">
                        <button onClick={() => setResultUrl(null)} className="flex items-center justify-center w-10 h-10 rounded-full bg-black/5 dark:bg-white/5">
                            <span className="material-symbols-outlined text-sm">arrow_back</span>
                        </button>
                    </div>
                    <h1 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Resultado</h1>
                    <div className="flex size-10 shrink-0 items-center"></div>
                </header>
                <main className="flex flex-1 flex-col p-4 pt-2 items-center justify-center">
                    <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-black/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={resultUrl} alt="Resultado" className="w-full h-full object-contain" />
                    </div>
                    <a
                        href={resultUrl}
                        download="branda-enhanced.png"
                        target="_blank"
                        className="mt-6 flex w-full items-center justify-center rounded-xl bg-primary px-6 py-4 text-center font-bold text-background-dark transition-opacity duration-200 hover:opacity-80"
                    >
                        Download Imagem
                    </a>
                </main>
            </PageTransition>
        )
    }

    return (
        <PageTransition className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display">
            <header className="flex shrink-0 items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
                <div className="flex size-10 shrink-0 items-center justify-center">
                    <BackButton />
                </div>
                <h1 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center capitalize">
                    {sector}
                </h1>
                <div className="flex size-10 shrink-0 items-center"></div>
            </header>



            <main className="flex flex-1 flex-col p-4 pt-2 pb-24">
                {/* Guide Hint */}
                <div className="flex justify-end px-2 mb-2">
                    <button
                        onClick={() => setShowGuide(true)}
                        className="flex items-center gap-1.5 text-xs font-medium text-blue-400 bg-blue-400/10 px-3 py-1.5 rounded-full hover:bg-blue-400/20 transition-colors"
                    >
                        <span className="material-symbols-outlined text-[16px]">lightbulb</span>
                        Dicas para melhor resultado
                    </button>
                </div>

                {/* Upload Area */}
                <div className="flex flex-col items-center gap-6 flex-1 justify-center py-6">
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className="flex flex-col items-center justify-center gap-4 bg-black/5 dark:bg-white/5 rounded-xl w-full aspect-[4/3] max-w-[480px] cursor-pointer overflow-hidden border-2 border-dashed border-transparent hover:border-primary transition-all relative"
                    >
                        {previewUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
                        ) : (
                            <>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                                <span className="material-symbols-outlined text-5xl text-black/40 dark:text-white/40">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
                                </span>
                                <div className="flex max-w-[480px] flex-col items-center gap-1">
                                    <p className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] text-center">
                                        Toque para carregar uma imagem
                                    </p>
                                    <p className="text-black/60 dark:text-white/60 text-sm font-normal leading-normal text-center">
                                        Carregue uma imagem e veja a mágica acontecer.
                                    </p>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Styles Filter (Scrollable) */}
                <div className="flex flex-col gap-3 pt-4">
                    {/* Tags */}
                    <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar">
                        <div className={`flex h-9 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full px-4 ${!selectedStyle ? 'bg-primary text-white' : 'bg-black/5 dark:bg-white/5 text-black dark:text-white'}`}>
                            <p className="text-sm font-bold leading-normal">Populares</p>
                        </div>
                    </div>

                    {/* Styles Grid */}
                    <div className="grid grid-cols-2 gap-3 pb-3">
                        {styles.map(style => (
                            <div
                                key={style.id}
                                onClick={() => setSelectedStyle(style.id)}
                                className={`relative flex aspect-[2/3] w-full flex-col justify-end overflow-hidden rounded-xl bg-gray-300 dark:bg-gray-700 p-3 cursor-pointer ring-offset-2 ring-offset-background-dark transition-all ${selectedStyle === style.id ? 'ring-2 ring-primary' : ''}`}
                            >
                                <img alt={style.label} className="absolute inset-0 h-full w-full object-cover" src={style.image} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <div className="relative flex items-end justify-between">
                                    <p className="text-white text-sm font-bold leading-normal">{style.label}</p>
                                    {selectedStyle === style.id ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-primary"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M19 14c1.49-1.28 3.6-1.65 5.14-.35l.09.08c1.35 1.25 1.57 3.32.55 4.8l-.06.08-.12.15-4.5 5.2a1 1 0 0 1-1.36.14l-.1-.08-.09-.09-2.2-2.3a1 1 0 0 1 1.29-1.53l.11.08 1.48 1.54 3.74-4.33a1.48 1.48 0 0 0-.25-2.07l-.1-.08C21.74 14.54 20.25 14.88 19 16v-2Z" /><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <footer className="sticky bottom-0 bg-background-light dark:bg-background-dark p-4 pt-2">
                <button
                    disabled={!previewUrl || !selectedStyle || isProcessing}
                    onClick={handleEnhance}
                    className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="truncate">{isProcessing ? "A melhorar..." : "Melhorar Imagem"}</span>
                </button>
            </footer>

            <GuideModal open={showGuide} onOpenChange={setShowGuide} />
        </PageTransition >
    );
}
