import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: import.meta.env.ANTHROPIC_API_KEY
});

export const POST: APIRoute = async ({ request }) => {
  try {
    const { text, context } = await request.json();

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

  } catch (error: any) {
    console.error('Translation error:', error);
    return new Response(
      JSON.stringify({
        error: true,
        message: error?.status === 529 ? 'API overloaded, try again in a moment' : 'Translation failed'
      }),
      {
        status: error?.status || 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};
