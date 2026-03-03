import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: import.meta.env.ANTHROPIC_API_KEY
});

export const POST: APIRoute = async ({ request }) => {
  const { id, text, context } = await request.json();

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `You are translating content for a professional B2B consulting website.
Context: ${context}
Audience: Italian business professionals, PE funds, founders
Tone: Authoritative, peer-level, no fluff. Not overly formal but professional.

Translate this English text to Italian. Return ONLY the translated text, nothing else.

English:
${text}`
      }
    ]
  });

  const translation = message.content[0].type === 'text' ? message.content[0].text : '';

  return new Response(JSON.stringify({ translation }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
console.log('API Key starts with:', import.meta.env.ANTHROPIC_API_KEY?.substring(0, 10));
