import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const VECTORIZE_PROMPT = `You are an expert vector artist and SVG code generator. Your task is to convert the provided raster image into a high-quality, clean, and editable SVG file.
CRITICAL INSTRUCTIONS:
1. Analyze the image's geometric shapes, lines, and flat color areas.
2. Recreate the image using SVG <path> elements and simple shapes. Do NOT use the <image> tag or embed any raster data (like base64). The output must be pure vector.
3. Use the exact flat colors from the original image. Do not use gradients or shadows.
4. The output MUST be ONLY the raw SVG code, starting with <svg ...> and ending with </svg>. Do not wrap it in markdown code blocks, and do not add any explanations, introductory text, or any other characters before or after the SVG code.
5. The resulting SVG should be well-structured and easy to edit in vector software like Adobe Illustrator. Ensure the SVG has a valid 'viewBox' attribute matching the image's dimensions.
`;

const MAX_RETRIES = 3;
const INITIAL_DELAY_MS = 2000;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function withRetry<T>(apiCall: () => Promise<T>, nonRetriableFailureMessage: string, retriableFailureMessage: string): Promise<T> {
    let retries = 0;
    let delayMs = INITIAL_DELAY_MS;

    while (true) {
        try {
            return await apiCall();
        } catch (error: any) {
            console.error(`Error during API call (attempt ${retries + 1}):`, error);
            
            const errorMessage = (error.message || '').toLowerCase();
            const isRateLimitError = errorMessage.includes('429') || errorMessage.includes('resource_exhausted');

            if (isRateLimitError && retries < MAX_RETRIES) {
                retries++;
                const jitter = Math.random() * 1000; // Add jitter to avoid thundering herd
                const waitTime = delayMs + jitter;
                console.log(`Rate limit hit. Retrying in ${waitTime.toFixed(0)}ms...`);
                await delay(waitTime);
                delayMs *= 2; // Exponential backoff
            } else if (isRateLimitError) { // Max retries reached for rate limit error
                console.error(`API call failed after ${retries} retries due to rate limiting.`);
                throw new Error(retriableFailureMessage);
            } else { // Non-retriable error
                console.error(`API call failed due to a non-retriable error.`);
                throw new Error(nonRetriableFailureMessage);
            }
        }
    }
}

export const generateIllustration = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
    return withRetry(async () => {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: aspectRatio,
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0 && response.generatedImages[0].image.imageBytes) {
            return response.generatedImages[0].image.imageBytes;
        } else {
            // This will be caught and thrown as a non-retriable error by withRetry
            throw new Error("No image data received from the API.");
        }
    },
    "No se pudo generar la imagen. La API devolvió un error inesperado.",
    "Se excedió el límite de solicitudes para generar imágenes. Por favor, espera un momento y vuelve a intentarlo."
    );
};

export const vectorizeImage = async (base64ImageData: string, mimeType: string): Promise<string> => {
    return withRetry(async () => {
        const imagePart = {
            inlineData: {
                data: base64ImageData,
                mimeType: mimeType,
            },
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, { text: VECTORIZE_PROMPT }] },
        });

        const svgCode = response.text;
        
        const cleanedSvgCode = svgCode.replace(/```svg\n?/, '').replace(/```$/, '').trim();

        if (!cleanedSvgCode.startsWith('<svg') || !cleanedSvgCode.endsWith('</svg>')) {
             throw new Error("La API no devolvió un código SVG válido.");
        }

        return cleanedSvgCode;
    },
    "No se pudo vectorizar la imagen. La API devolvió un error inesperado.",
    "Se excedió el límite de solicitudes para vectorizar. Por favor, espera un momento y vuelve a intentarlo."
    );
}