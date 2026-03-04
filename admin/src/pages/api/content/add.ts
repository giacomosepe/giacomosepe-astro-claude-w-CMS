import type { APIRoute } from 'astro';
import { db } from '../../../lib/db';
import { content } from '../../../../../db/schema';

export const POST: APIRoute = async () => {
  await db.insert(content).values({
    page: 'home',
    section: 'intro',
    field: `para_${Date.now()}`,
    value_en: '',
    status: 'draft',
    updated_at: new Date().toISOString()
  });
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
