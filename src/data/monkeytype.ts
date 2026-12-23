export interface MonkeytypePB {
  label: string;
  wpm: number;
  raw: number;
  acc: number;
  con: number;
  date: string;
}

/**
 * Verified read-only snapshot from https://monkeytype.com/profile/ashishsinghbora
 * and https://monkeytype.com/account captured on 2026-12-24.
 */
export const monkeytypeStats = {
  username: 'ashishsinghbora',
  profileUrl: 'https://monkeytype.com/profile/ashishsinghbora',
  capturedAt: '2026-12-24',
  level: 92,
  totalXp: '212.0k',
  joined: '12 Apr 2025',
  testsStarted: 1059,
  testsCompleted: 1017,
  completionRate: '96%',
  totalTimeTyping: '12:25:04',
  estimatedWordsTyped: 55939,
  peakWpm: 148,
  peakMode: '10 words · 100% acc',
  avgWpm: 79,
  avgWpmLast10: 94,
  avgAcc: 95,
  avgAccLast10: 97,
  speedDeltaPerHour: '+1.93 WPM/hr',
  keyboard: 'Zebronics-MAX NINJA (Wireless Mechanical)',
  leaderboards: [
    { mode: '60s English', rank: '#89,376', percentile: 'Top 16.47%' },
    { mode: '15s English', rank: '#126,253', percentile: 'Top 22.92%' },
  ],
  timePBs: [
    { label: '15s', wpm: 123, raw: 123, acc: 100, con: 90, date: '21 Dec 2026' },
    { label: '30s', wpm: 114, raw: 115, acc: 95, con: 72, date: '27 Jun 2025' },
    { label: '60s', wpm: 105, raw: 105, acc: 98, con: 74, date: '21 May 2026' },
    { label: '120s', wpm: 92, raw: 92, acc: 95, con: 66, date: '30 Jun 2026' },
  ] satisfies MonkeytypePB[],
  wordPBs: [
    { label: '10 words', wpm: 148, raw: 148, acc: 100, con: 92, date: '04 Mar 2026' },
    { label: '25 words', wpm: 115, raw: 115, acc: 98, con: 76, date: '04 Mar 2026' },
    { label: '50 words', wpm: 112, raw: 112, acc: 98, con: 74, date: '07 Mar 2026' },
    { label: '100 words', wpm: 109, raw: 109, acc: 97, con: 75, date: '21 Mar 2026' },
  ] satisfies MonkeytypePB[],
};
