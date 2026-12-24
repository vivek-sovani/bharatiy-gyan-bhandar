import { TOPIC_CONTEXT as EN, type TopicContext } from './topic-context';
import { TOPIC_CONTEXT as MR } from './topic-context_mr';

// Import this only from server pages. The two context files hold several megabytes of text, so a
// page looks up its own topic here and passes just that to its client component.

export type TopicContexts = { en?: TopicContext; mr?: TopicContext };

export function contextsFor(...keys: string[]): TopicContexts {
  const key = keys.find((k) => EN[k]);
  return key ? { en: EN[key], mr: MR[key] } : {};
}
