import type { APIRoute } from 'astro';
import { db } from '../../../lib/db';
import { settings } from '../../../../../db/schema';
import { eq } from 'drizzle-orm';

export const POST: APIRoute = async ({ request }) => {
  const data = await request.json();
  const now = new Date().toISOString();

  for (const [key, value] of Object.entries(data)) {
    await db.update(settings)
      .set({ value: value as string, updated_at: now })
      .where(eq(settings.key, key));
  }

  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
