// admin/src/pages/api/cases/save.ts
import type { APIRoute } from 'astro';
import { db } from '../../../lib/db';
import { cases } from '../../../../../db/schema';
import { eq } from 'drizzle-orm';

export const POST: APIRoute = async ({ request }) => {
  const { id, company, description_en, description_it, result_en, result_it } = await request.json();

  await db.update(cases)
    .set({ company, description_en, description_it, result_en, result_it, updated_at: new Date().toISOString() })
    .where(eq(cases.id, id));

  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
