import {
  createCheckoutSession,
  getStripePayments,
} from "@stripe/firestore-stripe-payments";
import { firebaseApp } from "../firebase/client";

const successUrl =
  typeof window !== "undefined"
    ? `${window.location.origin}/pricing?status=success`
    : process.env.NEXT_PUBLIC_STRIPE_SUCCESS_URL ||
      "https://localhost/pricing?status=success";

const cancelUrl =
  typeof window !== "undefined"
    ? `${window.location.origin}/pricing?status=cancel`
    : process.env.NEXT_PUBLIC_STRIPE_CANCEL_URL ||
      "https://localhost/pricing?status=cancel";

export const payments = getStripePayments(firebaseApp, {
  productsCollection: "products",
  customersCollection: "customers",
});

export async function startStripeCheckout(priceId: string) {
  const session = await createCheckoutSession(payments, {
    price: priceId,
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  if (session?.url) {
    window.location.assign(session.url);
    return;
  }

  throw new Error("Não foi possível criar sessão de checkout.");
}



