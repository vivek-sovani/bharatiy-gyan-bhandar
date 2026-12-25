import { LIVING_KNOWLEDGE } from './living-knowledge-data';
import { LIVING_KNOWLEDGE as LIVING_KNOWLEDGE_MR } from './living-knowledge-data_mr';

export type TopicNames = Record<string, { en: string; mr: string }>;

// For server components: hands a client page the topic names without the whole topic data.
export const topicNames = (): TopicNames =>
  Object.fromEntries(LIVING_KNOWLEDGE.map((g) => [g.id, { en: g.name, mr: LIVING_KNOWLEDGE_MR.find((m) => m.id === g.id)!.name }]));
