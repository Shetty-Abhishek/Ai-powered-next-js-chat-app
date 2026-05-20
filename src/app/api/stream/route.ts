import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

/**
 * POST /api/stream
 * 
 * Streaming endpoint - returns real-time text responses
 * 
 * Request body:
 * {
 *   "prompt": "Your prompt here"
 * }
 * 
 * Response: Server-Sent Events (SSE) stream
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const prompt = body.prompt || "Explain what an LLM is in simple terms";

    // Validate input
    if (!prompt || prompt.trim().length === 0) {
      return new Response(JSON.stringify({ error: "Prompt cannot be empty" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Create streaming response
    const result = streamText({
      model: openai("gpt-4.1-mini"),
      prompt,
    });

    // Convert to text stream response (Server-Sent Events)
    return result.toTextStreamResponse();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return new Response(JSON.stringify({ error: message }), { status: 500 });
  }
}
