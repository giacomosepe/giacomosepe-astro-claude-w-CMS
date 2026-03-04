import type { APIRoute } from 'astro';
import { db } from '../../../lib/db';
import { content } from '../../../../../db/schema';
import { eq } from 'drizzle-orm';

export const POST: APIRoute = async ({ request }) => {
  const { id, value_en, value_it } = await request.json();

  // Get existing record to compare
  const existing = await db.select().from(content).where(eq(content.id, id));
  const current = existing[0];

  const enChanged = current?.value_en !== value_en;
  const translation_current = enChanged ? 0 : (value_it ? 1 : 0);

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
