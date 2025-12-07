export const PRICE_IDS = {
  starter: "price_1SaPjQLsjurCRyLCecx10KUq",
  pro: "price_1SaPjRLsjurCRyLCevVROX8X",
  growth: "price_1SaPjRLsjurCRyLCmmlX8V21",
} as const;

export type PlanKey = keyof typeof PRICE_IDS;

export const PLANS: Record<
  PlanKey,
  { name: string; price: string; credits: string; priceId: string }
> = {
  starter: {
    name: "Starter",
    price: "9,99 €",
    credits: "30 créditos/mês",
    priceId: PRICE_IDS.starter,
  },
  pro: {
    name: "Pro",
    price: "19,99 €",
    credits: "80 créditos/mês",
    priceId: PRICE_IDS.pro,
  },
  growth: {
    name: "Growth",
    price: "49,99 €",
    credits: "250 créditos/mês",
    priceId: PRICE_IDS.growth,
  },
};

export async function startCheckout(priceId: string) {
  const { startStripeCheckout } = await import("./client");
  return startStripeCheckout(priceId);
}

