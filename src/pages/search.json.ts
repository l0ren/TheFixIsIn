import type { APIRoute } from 'astro';
import { getSearchItems } from '../lib/entries';

// Pre-built at deploy time; the search box downloads this one small file.
export const GET: APIRoute = async () => {
  return new Response(JSON.stringify(await getSearchItems()), {
    headers: { 'Content-Type': 'application/json' },
  });
};
