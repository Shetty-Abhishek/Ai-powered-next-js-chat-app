import { generateCompletion } from "@/lib/openai";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface CompletionRequest {
  prompt: string;
  model?: string;
}

export interface CompletionResponse {
  provider: string;
  model: string;
  text: string;
  timestamp: Date;
}

/**
 * ChatService - Handles all chat-related business logic
 * Responsible for:
 * - Processing user input
 * - Calling the OpenAI utility
 * - Formatting responses
 * - Error handling
 */
export class ChatService {
  /**
   * Generate a completion response from a prompt
   */
  static async generateResponse(request: CompletionRequest): Promise<CompletionResponse> {
    try {
      // Validate input
      if (!request.prompt || request.prompt.trim().length === 0) {
        throw new Error("Prompt cannot be empty");
      }

      // Call OpenAI utility
      const text = await generateCompletion(request.prompt);

      // Format response
      return {
        provider: "openai",
        model: request.model || "gpt-4.1-mini",
        text,
        timestamp: new Date(),
      };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error occurred";
      throw new Error(`ChatService error: ${message}`);
    }
  }

  /**
   * Format a chat message for display
   */
  static formatMessage(role: "user" | "assistant", content: string): ChatMessage {
    return {
      id: Date.now().toString(),
      role,
      content,
      timestamp: new Date(),
    };
  }

  /**
   * Process user input and generate assistant response
   * This is the main orchestration method
   */
  static async processUserMessage(userInput: string): Promise<{
    userMessage: ChatMessage;
    assistantMessage: ChatMessage;
    response: CompletionResponse;
  }> {
    // Format user message
    const userMessage = this.formatMessage("user", userInput);

    // Generate response
    const response = await this.generateResponse({ prompt: userInput });

    // Format assistant message
    const assistantMessage = this.formatMessage("assistant", response.text);

    return {
      userMessage,
      assistantMessage,
      response,
    };
  }
}

export default ChatService;
