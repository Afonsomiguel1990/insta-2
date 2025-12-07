import { VertexAI } from "@google-cloud/vertexai";

// Configurações fixas para evitar regressões de região/modelo
const defaultTextModel = "gemini-3-pro-preview";
const defaultImageModel = "gemini-3-pro-image-preview";
const location = "global";

const project = process.env.GCLOUD_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;

if (!project) {
  throw new Error(
    "GCLOUD_PROJECT_ID ou FIREBASE_PROJECT_ID não definido. Configure o ambiente antes de usar Vertex AI."
  );
}

const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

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

export function getTextModel(modelId = defaultTextModel) {
  return vertex.getGenerativeModel({
    model: modelId,
    generationConfig: { temperature: 1 },
  });
}

export function getImageModel(modelId = defaultImageModel) {
  return vertex.getGenerativeModel({
    model: modelId,
    generationConfig: { temperature: 0.8 },
  });
}
