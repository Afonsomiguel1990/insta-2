"use client";

import Link from "next/link";
import { BackButton } from "@/components/ui/BackButton";
import { PageTransition } from "@/components/ui/PageTransition";

const sectors = [
    {
        id: "portrait",
        label: "Retrato",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEOOkWGCstlCbbnPR60fpJDf8SD87A9Th2pcGu37jRHtso2Wv1ZzLuNBGgwcvylivGXM07h0svHFaKU5km5J9N31iHRrcayfRksQtXt7yQb9xHVz6yWXJ4Vw3eoWvG7sOT4_xR7fqiDAEY35UonZcJk5eGrVoPPN2SKNiWAHZ65KXP9PDv88U0W5BIuEZqALfuwA69p08p6_zOB16HLXpccGmsES-IdnYYtGbX9Mv-sN46X0e-bj9F0QZrbz9u7u2an1mOSNhR0LQ"
    },
    {
        id: "landscape",
        label: "Paisagem",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtzzga-bwlfTlr9Sf_RzjVoH2Bv-_rArU2dPU-UbNFaYaY8ipNqA3_rEv8Gfuvm1RZnbZQk2hDdEUzCO0HinclRSsfMc4LhS3l72fFMjHzMIjsOU49K_tgoT2Da-QVt7o3lZilCyyuk8kDbhqzQMUDoQ8K3VH4M_vpawRSXbL_bw2WVZU4BFai6vNOk0klBhZC8FpTyIeXevZ6iOw3zmxOlXWZQB0_pQxUHgtJU2pWqzvmZGElhdStx94I18_zHtfIB50hxUpmdyY"
    },
    {
        id: "food",
        label: "Comida",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmgqsHyM8tBjEm4IC9yaue69Ul8_NrjZtKrbFx7h4DW30WQISr531soOg3KTpxpTaBzlKzUmRi9NfjlE-h5vs57rU9L56P8xCgaWETCbTMMDZmOfPH4G3OdWSUfK8QW-YTJ_-J0cNEPefD1qdweY6SVfaGr89lzlfGXaYyJlxgvebcn9yAsiZrIMVGozfe3nBp35lKrh0ikwzr6LLmOrv3Pcyxt63IDetUnWhuQD6r0fii0jAwFHBKJ0QioZZVliwvrz97i4sJ9tE"
    },
    {
        id: "product",
        label: "Produto",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3DJRLoWoyJt-eIo9QHBUS4i6C9JSZikoiHK9n00e4Ikyabp47yvneBkICg5QUVWimDQoY7oqbYHYhQ6SmHO4vEAZ5sFVRJSXfkIvyUOxs6LoP4MXe8LL9Y5o4zi0jUCH4-ahqXtoW3Z7BrRzdqfLJZB2G7S6UGgt9xtCUiG2onJOxQgWSJZP-xZeToRuP6PoVNM8yBCM-Udf4i66PVCXI8W5GCOE0zPDnNvhFDU7fFqCK-eS7yvYPfxlJ88aPqaNXhnsa3bq78m8"
    },
    {
        id: "architecture",
        label: "Arquitetura",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnrxR4wywiovIujCmWrpBav8FTbcQd5maY78uLMR6SQY3FsSXTf0vUuAfOeorLxbejECwfWa2uTafHj3LHt_-sJu988UxQmWjjso7-NYWwk79wtFS1OwuHlQ3wshACRhAx_2qfbtrwQ75dVJIrOU8VOWmXwOQDoRXgZUl5A_AAJgLj4haDxdAQV78mM4f9w-_03LOwmXt16LXaWsQAvMWZ1QSSPYunrh3IEZ56omlTys-UsvlRvXCLezJS6TMaPGURqDygvS4_wIE"
    },
    {
        id: "other",
        label: "Outro",
        image: null
    }
];

export default function SectorSelectionPage() {
    return (
        <PageTransition className="relative flex h-screen w-full flex-col font-display group/design-root overflow-y-auto bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-10 flex items-center justify-between bg-background-light/80 p-4 pb-2 dark:bg-background-dark/80 backdrop-blur-sm">
                <div className="flex size-12 shrink-0 items-center justify-start text-slate-800 dark:text-white">
                    <BackButton href="/" />
                </div>
                <h2 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-slate-900 dark:text-white">
                    Selecionar Categoria
                </h2>
                <div className="size-12 shrink-0"></div>
            </header>
            <main className="flex-1 px-4">
                <h1 className="pt-6 pb-3 text-left text-[32px] font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                    Qual o tipo da sua foto?
                </h1>
                <p className="pb-3 pt-1 text-base font-normal leading-normal text-slate-600 dark:text-slate-300">
                    Para otimizar sua imagem, escolha o tipo de foto que você vai enviar.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 pb-8">
                    {sectors.map((sector) => (
                        <Link
                            key={sector.id}
                            href={`/enhance/${sector.id}`}
                            className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl border-2 border-transparent hover:border-primary transition-all"
                        >
                            {sector.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    alt={`Exemplo de foto de ${sector.label}`}
                                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                                    src={sector.image}
                                />
                            ) : (
                                <div className="h-full w-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                                    {/* Using Lucide icon for simplicity */}
                                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500 dark:text-slate-400"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                            <h2 className="absolute bottom-3 left-3 text-base font-bold text-white">
                                {sector.label}
                            </h2>
                        </Link>
                    ))}
                </div>
            </main>

            <nav className="fixed bottom-0 left-0 right-0 bg-[#0F0F13] border-t border-white/5 px-6 py-3 flex justify-between items-center z-50">
                <Link href="/dashboard" className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">home</span>
                    <span className="text-[10px] font-medium">Início</span>
                </Link>
                <Link href="/enhance" className="flex flex-col items-center gap-1 text-blue-500">
                    <span className="material-symbols-outlined filled">auto_awesome</span>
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
        </PageTransition >
    );
}
