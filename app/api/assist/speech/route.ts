import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Speech service is not configured on this server (missing GEMINI_API_KEY)." },
      { status: 503 },
    );
  }

  const contentType = request.headers.get("content-type") || "";

  // Mode 1: Transcribe uploaded microphone recording (multipart/form-data)
  if (contentType.includes("multipart/form-data")) {
    try {
      const formData = await request.formData();
      const audio = formData.get("audio");
      if (!(audio instanceof File) || audio.size === 0) {
        return NextResponse.json({ error: "No audio recording received." }, { status: 400 });
      }
      if (audio.size > 10 * 1024 * 1024) {
        return NextResponse.json({ error: "Audio clip is too large (max 10 MB)." }, { status: 400 });
      }

      const bytes = await audio.arrayBuffer();
      const base64 = Buffer.from(bytes).toString("base64");
      const mimeType = audio.type && audio.type.startsWith("audio/") ? audio.type.split(";")[0] : "audio/webm";

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { "User-Agent": "aistudio-build" } },
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-transcribe",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: "Transcribe the spoken customer question accurately in plain text. Preserve model numbers and security equipment terms cleanly. Output only the transcript.",
              },
              {
                inlineData: {
                  mimeType,
                  data: base64,
                },
              },
            ],
          },
        ],
      });

      const transcript = (response.text || "").trim();
      if (!transcript) {
        return NextResponse.json({ error: "Could not hear clear speech. Please try again." }, { status: 422 });
      }
      return NextResponse.json({ transcript });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to transcribe speech.";
      return NextResponse.json({ error: message }, { status: 502 });
    }
  }

  // Mode 2: Synthesize spoken WAV reply via Gemini TTS (application/json)
  try {
    const body = (await request.json()) as { text?: string };
    const text = (body.text || "").trim().slice(0, 900);
    if (!text) {
      return NextResponse.json({ error: "Missing text to speak." }, { status: 400 });
    }

    const ttsAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const response = await ttsAi.models.generateContent({
      model: "gemini-3.8-flash-lite-tts",
      contents: `Read calmly, clearly, and professionally in a confident tone: ${text}`,
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Charon" },
          },
        },
      },
    });

    const part = response.candidates?.[0]?.content?.parts?.[0];
    const audioBase64 = part?.inlineData?.data;
    const mimeType = part?.inlineData?.mimeType || "audio/wav";
    if (!audioBase64) {
      return NextResponse.json({ error: "No audio returned from speech synthesizer." }, { status: 502 });
    }

    return NextResponse.json({ audioBase64, mimeType });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Speech synthesis failed.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
