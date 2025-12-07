import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const payload = await request.text();
  const signature = request.headers.get("stripe-signature");

  // TODO: validar assinatura com STRIPE_WEBHOOK_SECRET e processar eventos.
  if (!signature) {
    return NextResponse.json({ error: "Assinatura ausente" }, { status: 400 });
  }

  return NextResponse.json({
    message: "Webhook Stripe stub. Implementar validação e fluxos de créditos.",
    payloadLength: payload.length,
  });
}



