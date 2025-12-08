
import { VertexAI } from "@google-cloud/vertexai";
import * as dotenv from "dotenv";
import path from "path";

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

async function testVertex() {
    console.log("Testing Vertex AI Connection...");

    const project = process.env.GCLOUD_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
    const location = process.env.GCLOUD_LOCATION || "us-central1";
    const modelId = process.env.VERTEX_AI_MODEL_IMAGE || "gemini-3-pro-image-preview";

    console.log(`Project: ${project}`);
    console.log(`Location: ${location}`);
    console.log(`Model: ${modelId}`);

    if (!project) {
        console.error("ERROR: No project ID found in env.");
        return;
    }

    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

    if (!clientEmail || !privateKey) {
        console.error("ERROR: Missing Firebase credentials (client_email or private_key).");
        return;
    }

    try {
        const vertex = new VertexAI({
            project,
            location,
            googleAuthOptions: {
                credentials: {
                    client_email: clientEmail,
                    private_key: privateKey,
                },
            },
        });

        const model = vertex.getGenerativeModel({
            model: modelId,
            generationConfig: { temperature: 0.8 },
        });

        console.log("Sending request to generate image...");
        const prompt = "A futuristic city with flying cars, neon lights, 4k render";

        // Note: The library signature for image generation might differ slightly depending on the exact model version
        // For Gemini multimodal, we often use generateContent with text prompt for images if it supports it, 
        // or specific imagen API. Let's try the standard generateContent first as used in the app.
        const result = await model.generateContent({
            contents: [{ role: 'user', parts: [{ text: prompt }] }]
        });

        console.log("Response received!");
        console.log(JSON.stringify(result, null, 2));

    } catch (error: any) {
        console.error("\n❌ FAILED:");
        console.error(error);
        if (error.response) {
            console.error("Response data:", JSON.stringify(error.response, null, 2));
        }
    }
}

testVertex();
