import { createClient } from "../../lib/supabase-server";
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

const {
  data: { user },
  error: authError,
} = await supabase.auth.getUser();

if (authError || !user) {
  return NextResponse.json(
    { error: "Unauthorized. Please log in first." },
    { status: 401 }
  );
}




    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("Gemini API key is not being loaded.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const { message } = await request.json();

    if (!message || typeof message !== "string" || !message.trim()) {
  return NextResponse.json(
    { error: "Please provide a valid message." },
    { status: 400 }
  );
}

if (message.length > 2000) {
  return NextResponse.json(
    { error: "Message is too long. Maximum 2000 characters allowed." },
    { status: 400 }
  );
}

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
    });

    return NextResponse.json({
      reply: response.text,
    });

  } catch (error) {
    console.error("Gemini API Error:", error);

    return NextResponse.json(
  { error: "Unable to process your message right now. Please try again." },
  { status: 500 }
);
  }
}
