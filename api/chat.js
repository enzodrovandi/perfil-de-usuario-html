// api/chat.js

import { xai } from '@ai-sdk/xai';
import { streamText } from 'ai';

// Permite que Vercel ejecute este código en el borde (edge), que es más rápido.
export const runtime = 'edge';

// Esta es la función principal que se ejecutará cuando se llame a /api/chat
export async function POST(req) {
  // Obtiene el mensaje del usuario desde la petición
  const { messages } = await req.json();

  // Llama al modelo de IA con el mensaje y obtiene una respuesta en streaming
  const result = await streamText({
    model: xai("grok-2-1212"), // ¡Asegúrate de usar el modelo correcto de xAI!
    messages,
  });

  // Devuelve la respuesta como un flujo de texto (streaming)
  return result.toAIStreamResponse();
}