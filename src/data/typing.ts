export type TypingTestMode = 'time' | 'words';

export interface TypingRecord {
  provider: string;
  profileUrl: string;
  snapshotDate: string;
  testMode: TypingTestMode;
  duration: string; // e.g. '15s', '60s', '10 words'
  wpm: number;
  rawWpm: number;
  accuracy: number;
  consistency: number;
  percentile?: string;
  globalRank?: string;
  personalBest: boolean;
  achievedDate?: string;
  testCount?: number;
  keyboard?: string;
  notes?: string;
}

export interface TypingProviderProfile {
  id: string;
  provider: string;
  username: string;
  profileUrl: string;
  snapshotDate: string;
  joined?: string;
  level?: number;
  totalXp?: string;
  testsStarted?: number;
  testsCompleted: number;
  completionRate?: string;
  totalTimeTyping?: string;
  estimatedWordsTyped?: number;
  avgWpm?: number;
  avgWpmLast10?: number;
  avgAcc?: number;
  avgAccLast10?: number;
  speedDeltaPerHour?: string;
  bio?: string;
  records: TypingRecord[];
  leaderboards: Array<{
    mode: string;
    rank: string;
    percentile: string;
    wpm: number;
  }>;
  notes?: string;
}

export interface KeyboardSpec {
  id: string;
  model: string;
  active: boolean;
  period: string;
  layout: string;
  switchType: string;
  connectionType: string;
  keyCount?: string;
  pollingRate?: string;
  notes?: string;
}

/**
 * Provider-independent typing dataset.
 * Additional platforms (e.g., Keybr, TypeRacer, 10FastFingers) can be appended
 * to `typingProviders` without changing the /typing/ page layout.
 */
export const typingProviders: TypingProviderProfile[] = [
  {
    id: 'monkeytype',
    provider: 'Monkeytype',
    username: 'ashishsinghbora',
    profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
    snapshotDate: '2026-12-24',
    joined: '12 Apr 2025',
    level: 92,
    totalXp: '212.0k',
    testsStarted: 1059,
    testsCompleted: 1017,
    completionRate: '96%',
    totalTimeTyping: '12:25:04',
    estimatedWordsTyped: 55939,
    avgWpm: 79,
    avgWpmLast10: 94,
    avgAcc: 95,
    avgAccLast10: 97,
    speedDeltaPerHour: '+1.93 WPM/hr',
    bio: 'Slower then the turtle.',
    leaderboards: [
      { mode: '60s English (Timed)', rank: '#89,376', percentile: 'Top 16.47%', wpm: 105 },
      { mode: '15s English (Timed)', rank: '#126,253', percentile: 'Top 22.92%', wpm: 123 },
    ],
    records: [
      {
        provider: 'Monkeytype',
        profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
        snapshotDate: '2026-12-24',
        testMode: 'time',
        duration: '15s',
        wpm: 123,
        rawWpm: 123,
        accuracy: 100,
        consistency: 90,
        percentile: 'Top 22.92%',
        globalRank: '#126,253',
        personalBest: true,
        achievedDate: '2026-12-21',
        testCount: 1017,
        keyboard: 'Zebronics-MAX NINJA',
      },
      {
        provider: 'Monkeytype',
        profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
        snapshotDate: '2026-12-24',
        testMode: 'time',
        duration: '30s',
        wpm: 114,
        rawWpm: 115,
        accuracy: 95,
        consistency: 72,
        personalBest: true,
        achievedDate: '2025-06-27',
        keyboard: 'Zebronics-MAX NINJA',
      },
      {
        provider: 'Monkeytype',
        profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
        snapshotDate: '2026-12-24',
        testMode: 'time',
        duration: '60s',
        wpm: 105,
        rawWpm: 105,
        accuracy: 98,
        consistency: 74,
        percentile: 'Top 16.47%',
        globalRank: '#89,376',
        personalBest: true,
        achievedDate: '2026-05-21',
        keyboard: 'Zebronics-MAX NINJA',
      },
      {
        provider: 'Monkeytype',
        profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
        snapshotDate: '2026-12-24',
        testMode: 'time',
        duration: '120s',
        wpm: 92,
        rawWpm: 92,
        accuracy: 95,
        consistency: 66,
        personalBest: true,
        achievedDate: '2026-06-30',
        keyboard: 'Zebronics-MAX NINJA',
      },
      {
        provider: 'Monkeytype',
        profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
        snapshotDate: '2026-12-24',
        testMode: 'words',
        duration: '10 words',
        wpm: 148,
        rawWpm: 148,
        accuracy: 100,
        consistency: 92,
        personalBest: true,
        achievedDate: '2026-03-04',
        keyboard: 'Zebronics-MAX NINJA',
        notes: 'Short 10-word burst PB — not directly comparable to timed 60s leaderboard.',
      },
      {
        provider: 'Monkeytype',
        profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
        snapshotDate: '2026-12-24',
        testMode: 'words',
        duration: '25 words',
        wpm: 115,
        rawWpm: 115,
        accuracy: 98,
        consistency: 76,
        personalBest: true,
        achievedDate: '2026-03-04',
        keyboard: 'Zebronics-MAX NINJA',
      },
      {
        provider: 'Monkeytype',
        profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
        snapshotDate: '2026-12-24',
        testMode: 'words',
        duration: '50 words',
        wpm: 112,
        rawWpm: 112,
        accuracy: 98,
        consistency: 74,
        personalBest: true,
        achievedDate: '2026-03-07',
        keyboard: 'Zebronics-MAX NINJA',
      },
      {
        provider: 'Monkeytype',
        profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
        snapshotDate: '2026-12-24',
        testMode: 'words',
        duration: '100 words',
        wpm: 109,
        rawWpm: 109,
        accuracy: 97,
        consistency: 75,
        personalBest: true,
        achievedDate: '2026-03-21',
        keyboard: 'Zebronics-MAX NINJA',
      },
    ],
    notes: 'Read-only snapshot captured from the logged-in Monkeytype profile and account summary.',
  },
];

export const keyboardHistory: KeyboardSpec[] = [
  {
    id: 'zebronics-max-ninja',
    model: 'Zebronics-MAX NINJA',
    active: true,
    period: 'Current (recorded Dec 2026)',
    layout: 'Not recorded',
    switchType: 'Mechanical (exact switch variant not recorded)',
    connectionType: 'Wireless',
    keyCount: 'Not recorded',
    pollingRate: 'Not verified',
    notes: 'Listed on public Monkeytype profile as "Zebronics-MAX NINJA (Wireless premium mechanical Keyboard)".',
  },
];
