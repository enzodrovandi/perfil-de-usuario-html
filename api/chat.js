// api/chat.js

import { xai } from '@ai-sdk/xai';
import { streamText } from 'ai';

export const runtime = 'edge';

export async function POST(req) {
  const { messages } = await req.json();

  const result = await streamText({
    // Usando el modelo que probaste y te funcionó
    model: xai('grok-2-1212'),
    messages,
  });

  // Usamos el ".textStream" que descubriste y lo enviamos con un Response estándar
  return new Response(result.textStream);
}