import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: import.meta.env.ANTHROPIC_API_KEY });

export const POST: APIRoute = async ({ request }) => {
  const { description_en, result_en } = await request.json();

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 1024,
    messages: [{
      role: 'user',
      content: `Translate these two fields for a B2B consulting website.
Audience: Italian PE funds, founders, business owners.
Tone: Professional, peer-level, authoritative. Not overly formal.
Return ONLY a JSON object with keys description_it and result_it.

Description EN: ${description_en}
Result EN: ${result_en}`
    }]
  });

  const text = message.content[0].type === 'text' ? message.content[0].text : '{}';
  const clean = text.replace(/```json|```/g, '').trim();
  const data = JSON.parse(clean);

  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' }
  });
};
