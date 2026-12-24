import { cardEntries, pageEntries } from '@/lib/page-list';

// Published as /search-index.json and fetched only when someone opens the search page.
export const dynamic = 'force-static';

export function GET() {
  return Response.json([...pageEntries(), ...cardEntries()]);
}
