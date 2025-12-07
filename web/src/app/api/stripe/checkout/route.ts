import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const priceId = body?.priceId as string | undefined;

  if (!priceId) {
    return NextResponse.json(
      { error: "priceId é obrigatório." },
      { status: 400 }
    );
  }

  // TODO: Integrar com a extensão Stripe ou SDK para criar sessão de checkout.
  // Para a extensão, delega para a callable/endpoint gerado pela extensão e devolve o url.
  return NextResponse.json(
    {
      message:
        "Checkout stub. Ligar à extensão Stripe e devolver url de sessão quando configurado.",
      priceId,
    },
    { status: 200 }
  );
}

