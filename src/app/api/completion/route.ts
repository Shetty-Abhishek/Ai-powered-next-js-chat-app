import ChatService from "@/services/chatService";

/**
 * POST /api/completion
 * 
 * Receives a prompt and returns a completion response from GPT
 * 
 * Request body:
 * {
 *   "prompt": "Your prompt here"
 * }
 * 
 * Response:
 * {
 *   "provider": "openai",
 *   "model": "gpt-4.1-mini",
 *   "text": "Response text...",
 *   "timestamp": "2026-05-19T..."
 * }
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const prompt = body.prompt || "Explain what an LLM is in simple terms";

    // Use ChatService to handle business logic
    const response = await ChatService.generateResponse({ prompt });

    return Response.json(response);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return new Response(JSON.stringify({ error: message }), { status: 500 });
  }
}