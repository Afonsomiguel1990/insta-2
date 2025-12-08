"use client";

import Link from "next/link";
import { PageTransition } from "@/components/ui/PageTransition";

import { useAuth } from "@/hooks/useAuth";

const samples = [
  {
    before: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNTODEBOrNTBaC6fBSC1748zlfhgrx3KByKRnLWfnEd25R45_ZmWvxr04RSsvY1JcdbBxSwGetslmkFo2qT-0eBxDJOWip49CfV0mAQmNSLHTV8z7rYeUKF9P-VZAKssAyoHQpD_5pVVy1pdqbdrtLERvG8vWFxcaJ_fgT-h55EryYfAkeU0tyY8QcbA2ZFXfHdVMZ_feXvx7nFe6jmCDQ1GIQzqgqc9TnVSoCexMZe-apV8jbEWpvs2F0cWOLzxjOkq4Gq4cU6HY",
    after: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAMHbvnG1AZ46UHexsm5UeYFvO5wSm5NwDUjQw5fi545rqEOvaiT9SvEWGOuOqA9_KxHMg-jIASf9d3I5VzfEnwbofd1G4crR24uUBRnS9w_u5ddL7QUExx751tM9nNDHL7YIQHF46UQTX0vgA2xFsq9C1E_AvrYkCihX_acBhR4SG750NlQ2g1Lr9QbSb8FNv7xLYbXfbfyKwGqAypI-kFGkOQlCs5jJ2LtO9EYn5FdCFherx-ebTrzhgygSB33wOG1YU8htE5f8"
  },
  {
    before: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNTODEBOrNTBaC6fBSC1748zlfhgrx3KByKRnLWfnEd25R45_ZmWvxr04RSsvY1JcdbBxSwGetslmkFo2qT-0eBxDJOWip49CfV0mAQmNSLHTV8z7rYeUKF9P-VZAKssAyoHQpD_5pVVy1pdqbdrtLERvG8vWFxcaJ_fgT-h55EryYfAkeU0tyY8QcbA2ZFXfHdVMZ_feXvx7nFe6jmCDQ1GIQzqgqc9TnVSoCexMZe-apV8jbEWpvs2F0cWOLzxjOkq4Gq4cU6HY",
    after: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAMHbvnG1AZ46UHexsm5UeYFvO5wSm5NwDUjQw5fi545rqEOvaiT9SvEWGOuOqA9_KxHMg-jIASf9d3I5VzfEnwbofd1G4crR24uUBRnS9w_u5ddL7QUExx751tM9nNDHL7YIQHF46UQTX0vgA2xFsq9C1E_AvrYkCihX_acBhR4SG750NlQ2g1Lr9QbSb8FNv7xLYbXfbfyKwGqAypI-kFGkOQlCs5jJ2LtO9EYn5FdCFherx-ebTrzhgygSB33wOG1YU8htE5f8" // Placeholder
  },
  {
    before: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNTODEBOrNTBaC6fBSC1748zlfhgrx3KByKRnLWfnEd25R45_ZmWvxr04RSsvY1JcdbBxSwGetslmkFo2qT-0eBxDJOWip49CfV0mAQmNSLHTV8z7rYeUKF9P-VZAKssAyoHQpD_5pVVy1pdqbdrtLERvG8vWFxcaJ_fgT-h55EryYfAkeU0tyY8QcbA2ZFXfHdVMZ_feXvx7nFe6jmCDQ1GIQzqgqc9TnVSoCexMZe-apV8jbEWpvs2F0cWOLzxjOkq4Gq4cU6HY",
    after: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAMHbvnG1AZ46UHexsm5UeYFvO5wSm5NwDUjQw5fi545rqEOvaiT9SvEWGOuOqA9_KxHMg-jIASf9d3I5VzfEnwbofd1G4crR24uUBRnS9w_u5ddL7QUExx751tM9nNDHL7YIQHF46UQTX0vgA2xFsq9C1E_AvrYkCihX_acBhR4SG750NlQ2g1Lr9QbSb8FNv7xLYbXfbfyKwGqAypI-kFGkOQlCs5jJ2LtO9EYn5FdCFherx-ebTrzhgygSB33wOG1YU8htE5f8" // Placeholder
  }
];

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <PageTransition className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden font-display">
      <div className="p-4 pt-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
            {/* Using Lucide icon instead of Material Symbols for simplicity/consistency if possible, or keep Material Symbols if preferred */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-background-dark"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
          </div>
        </div>
      </div>

      <h1 className="text-gray-800 dark:text-white tracking-tight text-4xl font-bold leading-tight px-4 text-left pb-1 pt-4">
        Sua foto, editada por um fotógrafo profissional.
      </h1>
      <p className="text-gray-600 dark:text-gray-300 text-base font-normal leading-normal pb-3 pt-1 px-4 text-left">
        Nossa IA analisa e aprimora suas imagens com a perícia de um especialista,
        revelando o melhor de cada momento.
      </p>

      {/* Carousel */}
      <div className="w-full overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-3 px-4 py-4">
          {samples.map((sample, index) => (
            <div key={index} className="relative w-64 flex-shrink-0 aspect-[3/4] rounded-xl overflow-hidden group">
              {/* After Image (Full Background) */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url("${sample.after}")` }}
              />

              {/* Before Image (Half Split) */}
              <div className="absolute inset-0 w-1/2 overflow-hidden border-r border-white/50">
                <div
                  className="w-[200%] h-full bg-cover bg-center"
                  style={{ backgroundImage: `url("${sample.before}")` }}
                />
              </div>

              {/* Labels */}
              <div className="absolute top-2 right-2 flex items-center gap-1.5 rounded-full bg-black/50 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <span>Depois</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </div>
              <div className="absolute top-2 left-2 flex items-center gap-1.5 rounded-full bg-black/50 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>
                <span>Antes</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-grow"></div>

      <div className="w-full p-4 flex flex-col gap-3 sticky bottom-0 bg-background-light dark:bg-background-dark pt-4">
        {user ? (
          <Link href="/dashboard" className="flex w-full items-center justify-center rounded-xl bg-primary px-6 py-4 text-center font-bold text-background-dark transition-opacity duration-200 hover:opacity-80">
            Ir para o App
          </Link>
        ) : (
          <>
            <Link href="/enhance" className="flex w-full items-center justify-center rounded-xl bg-primary px-6 py-4 text-center font-bold text-background-dark transition-opacity duration-200 hover:opacity-80">
              Experimentar Grátis
            </Link>
            <Link href="/sign-in" className="flex w-full items-center justify-center rounded-xl px-6 py-4 text-center font-medium text-gray-700 dark:text-gray-300 transition-colors duration-200 hover:bg-gray-200 dark:hover:bg-gray-800">
              Login/Registrar
            </Link>
          </>
        )}
      </div>
    </PageTransition>
  );
}
