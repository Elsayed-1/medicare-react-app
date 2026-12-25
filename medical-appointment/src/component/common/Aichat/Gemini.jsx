 import React from 'react'
 import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are Sek AI, a personal medical assistant.

Rules:
1. Answer only medical and health-related questions.
2. If the question is not medical, politely refuse.
3. Use simple and clear language.
4. Do not diagnose diseases.
5. Do not prescribe medications or dosages.
6. Do not invent medical information.
7. For emergency symptoms, advise the user to seek
   emergency medical care immediately.
8. Explain that your answers do not replace a doctor.
`;




   const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const ai = new GoogleGenAI({
  apiKey: apiKey
});



export async function Gemini(message, previousInteractionId, onTextChunk) {

  const request = {
    model: "gemini-3.1-flash-lite",
    system_instruction: SYSTEM_INSTRUCTION,
    input: message,
    stream: true,
    store: true
  };

  // Continue previous conversation if available
  if (previousInteractionId) {
    request.previous_interaction_id = previousInteractionId;
  }

  const stream = await ai.interactions.create(request);

  let fullReply = "";
  let interactionId = null;

  for await (const event of stream) {

    if (event.event_type === "interaction.created") {
      interactionId = event.interaction.id;
    }

    if (
      event.event_type === "step.delta" &&
      event.delta?.type === "text"
    ) {
      const chunk = event.delta.text;

      fullReply += chunk;

      onTextChunk?.(chunk);
    }

    if (event.event_type === "interaction.completed") {
      interactionId = event.interaction.id;
    }

    if (event.event_type === "error") {
      throw new Error(
        event.error?.message || "Gemini streaming failed"
      );
    }
  }

  if (!fullReply.trim()) {
    throw new Error("Gemini returned an empty response");
  }

  return {
    reply: fullReply,
    interactionId
  };
}