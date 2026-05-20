"use client";

import { useState } from "react";
import ChatInput from "@/components/ChatInput";
import StreamingChat from "@/components/StreamingChat";

export default function Home() {
  const [mode, setMode] = useState<"normal" | "streaming">("normal");

  return (
    <div>
      {/* Mode Switcher */}
      <div className="fixed top-0 right-0 z-50 p-4 flex gap-2">
        <button
          onClick={() => setMode("normal")}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            mode === "normal"
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          }`}
        >
          💬 Normal Chat
        </button>
        <button
          onClick={() => setMode("streaming")}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            mode === "streaming"
              ? "bg-purple-600 text-white shadow-lg"
              : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          }`}
        >
          🎬 Streaming Chat
        </button>
      </div>

      {/* Chat Modes */}
      {mode === "normal" && <ChatInput />}
      {mode === "streaming" && <StreamingChat />}
    </div>
  );
}
