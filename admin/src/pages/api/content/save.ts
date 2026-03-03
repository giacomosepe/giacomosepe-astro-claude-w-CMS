import type { APIRoute } from 'astro';
import { db } from '../../../lib/db';
import { content } from '../../../../../db/schema';
import { eq } from 'drizzle-orm';

export const POST: APIRoute = async ({ request }) => {
  const { id, value_en, value_it } = await request.json();

  await db.update(content)
    .set({
      value_en,
      value_it,
      updated_at: new Date().toISOString()
    })
    .where(eq(content.id, id));

  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
