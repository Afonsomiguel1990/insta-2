import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { getImageModel, getTextModel } from "@/lib/vertex";
import { v4 as uuidv4 } from "uuid";

export async function POST() {
  const db = getAdminDb();
  const usersSnap = await db
    .collection("users")
    .where("autopilotEnabled", "==", true)
    .get();

  const generated: string[] = [];

  for (const doc of usersSnap.docs) {
    const user = doc.data() || {};
    const userId = doc.id;
    const pillar = user?.strategy?.contentPillars?.[0] || "Autopilot";
    const tone = user?.strategy?.toneOfVoice || "informal";
    const topic =
      user?.nextAutopilotTopic ||
      `Ideia automática para ${pillar} em ${new Date().toLocaleDateString()}`;

    try {
      const textModel = getTextModel();
      const textPrompt = [
        `Gera um breve de social media para autopilot.`,
        `Tema: ${topic}. Pilar: ${pillar}. Tom: ${tone}.`,
        `Inclui caption em PT-BR/PT, CTA curta e prompt de imagem conciso.`,
      ].join(" ");

      const textResult = await textModel.generateContent(textPrompt);
      const textResponse =
        textResult.response.candidates?.[0]?.content?.parts?.[0]?.text || "";

      const captionMatch = textResponse.match(/Caption:\s*(.+)/i);
      const ctaMatch = textResponse.match(/CTA:\s*(.+)/i);
      const imagePromptMatch = textResponse.match(/Prompt de imagem:\s*(.+)/i);

      const caption =
        captionMatch?.[1]?.trim() ||
        textResponse.slice(0, 400) ||
        `Post autopilot: ${topic}`;
      const cta = ctaMatch?.[1]?.trim() || "Agende ou publique";
      const imagePrompt =
        imagePromptMatch?.[1]?.trim() ||
        `Social media post, topic: ${topic}, style: modern`;

      let imageUrl =
        "https://placehold.co/1024x1024/1c1022/ad2bee?text=Autopilot";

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
          imageUrl = `data:image/png;base64,${b64}`;
        }
      } catch (err) {
        console.error("Autopilot imagem falhou:", err);
      }

      const postId = uuidv4();
      await db.collection("posts").doc(postId).set({
        userId,
        type: "single",
        status: "generated",
        source: "autopilot",
        platform: "instagram",
        pillar,
        prompt: imagePrompt,
        images: [{ url: imageUrl, width: 1024, height: 1024 }],
        caption,
        cta,
        hashtags: [],
        createdAt: new Date(),
        scheduledFor: null,
      });

      generated.push(postId);
    } catch (err) {
      console.error("Autopilot falhou para user", userId, err);
    }
  }

  return NextResponse.json(
    {
      message: "Autopilot executado",
      generatedCount: generated.length,
      posts: generated,
    },
    { status: 200 }
  );
}

