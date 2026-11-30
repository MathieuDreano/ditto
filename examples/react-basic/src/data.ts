/** A small, deterministic list of nested records — the kind of payload an API returns. */
export interface Issue {
  number: number;
  title: string;
  state: 'open' | 'closed';
  author: { login: string; team: string };
  labels: Array<{ name: string; color: string }>;
  assignees: string[];
  reactions: Record<string, number>;
  milestone?: { title: string; due: string };
  createdAt: string;
  closedAt?: string;
}

const TITLES = [
  'Crash when',
  'Slow rendering of',
  'Add support for',
  'Docs: explain',
  'Flaky test in',
  'Wrong output for',
];
const TOPICS = [
  'nested arrays',
  'large files',
  'dark mode',
  'CSV export',
  'keyboard navigation',
  'unicode keys',
];
const PEOPLE = [
  { login: 'ada', team: 'core' },
  { login: 'grace', team: 'core' },
  { login: 'linus', team: 'platform' },
  { login: 'margaret', team: 'platform' },
  { login: 'alan', team: 'docs' },
];
const LABELS = [
  { name: 'bug', color: '#d73a4a' },
  { name: 'enhancement', color: '#a2eeef' },
  { name: 'docs', color: '#0075ca' },
  { name: 'performance', color: '#fbca04' },
];
const REACTIONS = ['+1', 'heart', 'rocket', 'eyes'];

export function makeIssues(count: number): Issue[] {
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const pick = <T>(items: readonly T[]): T => items[Math.floor(random() * items.length)]!;
  const start = Date.UTC(2025, 0, 1);

  return Array.from({ length: count }, (_, index) => {
    const created = start + Math.floor(random() * 300) * 86_400_000;
    const closed = random() < 0.55;
    const reactions: Record<string, number> = {};
    for (const reaction of REACTIONS)
      if (random() < 0.4) reactions[reaction] = 1 + Math.floor(random() * 20);
    const issue: Issue = {
      number: index + 1,
      title: `${pick(TITLES)} ${pick(TOPICS)}`,
      state: closed ? 'closed' : 'open',
      author: pick(PEOPLE),
      labels: LABELS.filter(() => random() < 0.35),
      assignees: PEOPLE.filter(() => random() < 0.2).map((person) => person.login),
      reactions,
      createdAt: new Date(created).toISOString(),
    };
    if (random() < 0.4)
      issue.milestone = { title: `v${1 + Math.floor(random() * 3)}.0`, due: '2025-12-01' };
    if (closed)
      issue.closedAt = new Date(created + Math.floor(random() * 30) * 86_400_000).toISOString();
    return issue;
  });
}
