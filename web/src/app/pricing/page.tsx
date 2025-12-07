"use client";

import { PLANS, startCheckout } from "@/lib/stripe/prices";

export default function PricingPage() {
  const plans = Object.values(PLANS);

  const handleCheckout = async (priceId: string) => {
    try {
      await startCheckout(priceId);
    } catch (error) {
      console.error(error);
      alert("Não foi possível iniciar o checkout. Verifica a extensão/Stripe.");
    }
  };

  return (
    <div className="min-h-screen bg-background-dark px-4 pb-16 pt-8 text-white">
      <header className="mb-6 flex items-center justify-between">
        <div className="h-10 w-10 rounded-full bg-white/5" />
        <h1 className="text-lg font-semibold">Planos</h1>
        <div className="h-10 w-10 rounded-full bg-white/5" />
      </header>

      <main className="space-y-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="space-y-2 rounded-2xl bg-background-card p-4 shadow-lg border border-white/5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base font-semibold">{plan.name}</p>
                <p className="text-sm text-text-muted">{plan.credits}</p>
              </div>
              <p className="text-lg font-semibold">{plan.price}</p>
            </div>
            <button
              onClick={() => handleCheckout(plan.priceId)}
              className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white"
            >
              Escolher plano
            </button>
          </div>
        ))}
      </main>
    </div>
  );
}

