
"use client";

import { useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function AIAssistant() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage() {
    const userMessage = message.trim();

    if (userMessage === "" || isLoading) return;

    const updatedMessages = [
      ...messages,
      { role: "user" as const, content: userMessage },
    ];

    setMessages(updatedMessages);
    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Sorry, I couldn't get a response. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-8">
      <h2 className="text-xl font-bold text-gray-900">
        InsightAI Assistant
      </h2>

      <p className="text-gray-500 text-sm mt-1">
        Ask me anything about your dashboard.
      </p>

      <div className="mt-5 space-y-3">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg ${
              msg.role === "user"
                ? "bg-blue-100 text-gray-800 ml-auto"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            <p className="text-xs font-semibold mb-1">
              {msg.role === "user" ? "You" : "InsightAI"}
            </p>
            {msg.content}
          </div>
        ))}

        {isLoading && (
          <p className="text-gray-500 text-sm">
            InsightAI is thinking...
          </p>
        )}
      </div>

      <div className="flex gap-3 mt-5">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="Type your message..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-gray-900"
        />

        <button
          onClick={sendMessage}
          disabled={isLoading}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? "Thinking..." : "Send"}
        </button>
      </div>
    </div>
  );
}
