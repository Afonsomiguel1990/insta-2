import { NextRequest, NextResponse } from "next/server";
import {
  getAdminAuth,
  getAdminDb,
  getAdminStorage,
} from "@/lib/firebase/admin";
import { getImageModel, getTextModel } from "@/lib/vertex";
import { consumeCredits, hasCredits, CREDIT_COSTS } from "@/lib/credits";
import { v4 as uuidv4 } from "uuid";

type GenerateRequest = {
  topic?: string;
  pillar?: string;
  styleTags?: string[];
  tone?: string;
};

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.replace("Bearer ", "")
    : null;

  if (!token) {
    return NextResponse.json(
      { error: "Auth token ausente." },
      { status: 401 }
    );
  }

  let uid: string | null = null;
  const postId = uuidv4();

  try {
    const decoded = await getAdminAuth().verifyIdToken(token);
    uid = decoded.uid;
  } catch {
    return NextResponse.json({ error: "Token inválido." }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as GenerateRequest;

  const topic = body.topic?.trim();
  if (!topic) {
    return NextResponse.json(
      { error: "topic é obrigatório" },
      { status: 400 }
    );
  }

  const pillar = body.pillar || "general";
  const tone = body.tone || "informal";
  const styleTags = body.styleTags || [];
  const creditCost = CREDIT_COSTS.single; // TODO: support carousel

  // Check credits before generation
  const hasEnoughCredits = await hasCredits(uid, creditCost);
  if (!hasEnoughCredits) {
    return NextResponse.json(
      { error: "Créditos insuficientes. Faz upgrade do plano para continuar." },
      { status: 402 }
    );
  }

  try {
    const textModel = getTextModel();

    // Request JSON output to avoid markdown/briefing issues
    const prompt = `Gera um post para Instagram sobre: "${topic}"
Pilar de conteúdo: ${pillar}
Tom de voz: ${tone}
${styleTags.length ? `Estilo visual desejado: ${styleTags.join(", ")}` : ""}

Responde APENAS com um JSON válido neste formato exato (sem markdown, sem explicações):
{
  "caption": "caption em português pronta para publicar (máximo 300 caracteres)",
  "cta": "call to action curto",
  "imagePrompt": "prompt detalhado em inglês para gerar uma imagem, incluindo estilo visual, cores, composição"
}`;

    const textResult = await textModel.generateContent(prompt);
    const textResponse =
      textResult.response.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // Parse JSON response - handle potential markdown code blocks
    const cleanJson = textResponse
      .replace(/```json\n?/gi, "")
      .replace(/```\n?/gi, "")
      .trim();

    let caption = "Post gerado pela Branda ✨";
    let cta = "Sabe mais em breve!";
    let imagePrompt = `Professional social media post about ${topic}, modern design, vibrant colors, high quality`;

    try {
      const parsed = JSON.parse(cleanJson);
      caption = parsed.caption || caption;
      cta = parsed.cta || cta;
      imagePrompt = parsed.imagePrompt || imagePrompt;
    } catch {
      // If JSON parsing fails, try to extract from raw response
      console.warn("JSON parse failed, using fallback extraction");
      if (textResponse.length > 10) {
        caption = textResponse.slice(0, 300).replace(/[#*_`]/g, "").trim();
      }
    }

    let imageUrl =
      "https://placehold.co/1024x1024/1c1022/ad2bee?text=Gerado+via+Gemini";

    try {
      const imageModel = getImageModel();
      const imageResult = await imageModel.generateContent({
        contents: [
          {
            role: "user",
            parts: [{ text: imagePrompt }],
          },
        ],
      });

      const b64 = imageResult.response.candidates
        ?.flatMap((c: { content?: { parts?: Array<{ inlineData?: { data?: string } }> } }) => c.content?.parts || [])
        .find((p: { inlineData?: { data?: string } }) => p.inlineData)
        ?.inlineData?.data as string | undefined;

      if (b64) {
        const storage = getAdminStorage();
        const bucket = storage.bucket();
        const filePath = `generated/${uid}/${postId}.png`;
        const file = bucket.file(filePath);

        await file.save(Buffer.from(b64, "base64"), {
          contentType: "image/png",
          resumable: false,
          metadata: { cacheControl: "public, max-age=31536000" },
        });

        await file.makePublic();
        imageUrl = file.publicUrl();
      }
    } catch (err: unknown) {
      console.error("Falha ao gerar imagem Gemini:", err);
    }

    const db = getAdminDb();
    await db.collection("posts").doc(postId).set({
      userId: uid,
      type: "single",
      status: "generated",
      source: "manual",
      platform: "instagram",
      pillar,
      prompt: imagePrompt,
      images: [{ url: imageUrl, width: 1024, height: 1024 }],
      caption,
      cta,
      hashtags: [],
      creditsUsed: creditCost,
      createdAt: new Date().toISOString(),
    });

    // Consume credits after successful save
    await consumeCredits(uid, creditCost);

    return NextResponse.json({
      id: postId,
      caption,
      cta,
      imageUrl,
      pillar,
    });
  } catch (error: unknown) {
    console.error("Erro na geração do post:", error);

    const errorMessage = error instanceof Error ? error.message : "";
    if (errorMessage.includes("PERMISSION_DENIED")) {
      return NextResponse.json(
        {
          error:
            "Permissão negada no Vertex AI. Verifica se a API Vertex AI está ativada no Google Cloud Console para este projeto e se a conta de serviço tem permissões.",
        },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: "Falha na geração" },
      { status: 500 }
    );
  }
}

