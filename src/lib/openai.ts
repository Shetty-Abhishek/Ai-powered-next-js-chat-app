import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

// Disable TLS verification for proxy environments (dev only)
if (process.env.NODE_ENV === "development") {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  delete process.env.HTTP_PROXY;
  delete process.env.HTTPS_PROXY;
  delete process.env.http_proxy;
  delete process.env.https_proxy;
}

export async function generateCompletion(prompt: string): Promise<string> {
  try {
    const { text } = await generateText({
      model: openai("gpt-4.1-mini"),
      prompt,
    });
    return text;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`OpenAI API error: ${message}`);
  }
}
