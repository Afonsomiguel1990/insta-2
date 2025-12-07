import { NextRequest, NextResponse } from "next/server";
import {
  getAdminAuth,
  getAdminDb,
  getAdminStorage,
} from "@/lib/firebase/admin";
import { getImageModel, getTextModel } from "@/lib/vertex";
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

  try {
    const textModel = getTextModel();
    const prompt = [
      `Cria um breve de post para social media.`,
      `Tema: ${topic}.`,
      `Pilar: ${pillar}.`,
      `Tom: ${tone}.`,
      `Inclui: caption completa (PT), CTA curto e prompt de imagem conciso.`,
      styleTags.length ? `Estilo visual: ${styleTags.join(", ")}.` : "",
    ].join(" ");

    const textResult = await textModel.generateContent(prompt);
    const textResponse =
      textResult.response.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const captionMatch = textResponse.match(/Caption:\s*(.+)/i);
    const ctaMatch = textResponse.match(/CTA:\s*(.+)/i);
    const imagePromptMatch = textResponse.match(/Prompt de imagem:\s*(.+)/i);

    const caption =
      captionMatch?.[1]?.trim() ||
      textResponse.slice(0, 400) ||
      "Post gerado.";
    const cta = ctaMatch?.[1]?.trim() || "Sabe mais em breve.";
    const imagePrompt =
      imagePromptMatch?.[1]?.trim() ||
      `Social media post, topic: ${topic}, style: ${styleTags.join(", ")}`;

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
        ?.flatMap((c) => c.content?.parts || [])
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
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({
      id: postId,
      caption,
      cta,
      imageUrl,
      pillar,
    });
  } catch (error: any) {
    console.error("Erro na geração do post:", error);

    if (error.message?.includes("PERMISSION_DENIED")) {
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

