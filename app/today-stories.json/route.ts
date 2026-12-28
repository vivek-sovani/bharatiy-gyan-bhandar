import { DAY_STORIES } from '@/lib/day-stories';

// Published as /today-stories.json. The home page carries only the first story and fetches the rest.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(DAY_STORIES);
}
