
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");
const { GoogleAuth } = require("google-auth-library");

const LOG_FILE = path.resolve(__dirname, "vertex-log.txt");
fs.writeFileSync(LOG_FILE, "Starting REST API test...\n");

function log(msg) {
    console.log(msg);
    fs.appendFileSync(LOG_FILE, msg + "\n");
}

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

async function testVertex() {
    log("Testing Vertex AI REST API...");

    const projectId = process.env.GCLOUD_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
    const location = "global";
    const modelId = "gemini-3-pro-image-preview";

    log(`Project: ${projectId}`);
    log(`Location: ${location}`);
    log(`Model: ${modelId}`);

    if (!projectId) {
        log("ERROR: No project ID found in env.");
        return;
    }

    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const privateKey = process.env.FIREBASE_PRIVATE_KEY ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n") : undefined;

    if (!clientEmail || !privateKey) {
        log("ERROR: Missing Firebase credentials (client_email or private_key).");
        return;
    }

    log(`Client Email: ${clientEmail}`);

    try {
        const auth = new GoogleAuth({
            credentials: {
                client_email: clientEmail,
                private_key: privateKey,
            },
            scopes: ["https://www.googleapis.com/auth/cloud-platform"],
        });

        const client = await auth.getClient();
        const accessToken = await client.getAccessToken();
        log("Got access token successfully!");

        // For global location, use aiplatform.googleapis.com without region prefix
        const endpoint = `https://aiplatform.googleapis.com/v1/projects/${projectId}/locations/${location}/publishers/google/models/${modelId}:generateContent`;
        log(`Endpoint: ${endpoint}`);

        const requestBody = {
            contents: [{ role: "user", parts: [{ text: "A futuristic city with flying cars, neon lights" }] }],
            generationConfig: {
                temperature: 0.8,
                topP: 0.95,
                maxOutputTokens: 32768,
            },
            safetySettings: [
                { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "OFF" },
                { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "OFF" },
                { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "OFF" },
                { category: "HARM_CATEGORY_HARASSMENT", threshold: "OFF" },
            ],
        };

        log("Sending request...");

        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${accessToken.token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(requestBody),
        });

        log(`Response status: ${response.status}`);

        const data = await response.text();
        log(`Response body: ${data.substring(0, 2000)}`); // First 2000 chars

    } catch (error) {
        log("\n❌ FAILED:");
        log(error.message);
    }
}

testVertex();
