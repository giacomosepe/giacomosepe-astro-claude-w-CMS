// admin/src/pages/api/cases/delete.ts
import type { APIRoute } from 'astro';
import { db } from '../../../lib/db';
import { cases } from '../../../../../db/schema';
import { eq } from 'drizzle-orm';

export const POST: APIRoute = async ({ request }) => {
  const { id } = await request.json();
  await db.delete(cases).where(eq(cases.id, id));
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
