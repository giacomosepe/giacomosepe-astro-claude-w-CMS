// admin/src/pages/api/cases/add.ts
import type { APIRoute } from 'astro';
import { db } from '../../../lib/db';
import { cases } from '../../../../../db/schema';

export const POST: APIRoute = async () => {
  await db.insert(cases).values({
    company: 'New Case',
    description_en: '',
    result_en: '',
    order_index: 99,
    status: 'draft',
    updated_at: new Date().toISOString()
  });
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
