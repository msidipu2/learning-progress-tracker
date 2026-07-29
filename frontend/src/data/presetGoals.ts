import { TopicNode } from '../types';

export const presetGoals: TopicNode[] = [
  {
    id: 'goal-bcs',
    title: 'BCS Preparation Goal',
    type: 'goal',
    category: 'BCS',
    progress: 65,
    children: [
      {
        id: 'module-bangla',
        title: 'MODULE: Bangla',
        type: 'module',
        progress: 60,
        children: [
          {
            id: 'topic-literature',
            title: 'Topic: Literature',
            type: 'topic',
            progress: 55,
            iconType: 'layers',
            description: 'Study of ancient, medieval, and modern Bengali literature.',
            notes: 'Remember key figures: Haraprasad Shastri discovered Charyapada in 1907. Srikrishnakirtan by Boro Chandidas.',
            codeSnippet: `// Literature Classification
const eras = ["Ancient (650-1200)", "Medieval (1200-1800)", "Modern (1800-Present)"];`,
            resources: [
              { id: 'r1', type: 'youtube', title: 'YouTube Tutorial: Bangla Literature Overview', url: 'https://youtube.com' },
              { id: 'r2', type: 'mdn', title: 'MDN Article: Historical Context', url: 'https://developer.mozilla.org' },
            ]
          },
          {
            id: 'topic-grammar',
            title: 'Topic: Grammar',
            type: 'topic',
            status: 'not_started',
            iconType: 'box',
            description: 'Bangla Grammar: Shondhi, Shamas, Karok, and Bhabshomprosharon.',
            notes: 'Important rules for Shondhi: Swaroshondhi vs Bjonjonshondhi shortcuts.',
            resources: [
              { id: 'r4', type: 'youtube', title: 'YouTube: Shondhi Shortcuts', url: 'https://youtube.com' }
            ]
          },
          {
            id: 'topic-translation',
            title: 'Topic: Translation',
            type: 'topic',
            status: 'completed',
            completed: true,
            iconType: 'check',
            description: 'Translation techniques between English and Bengali.',
            children: [
              {
                id: 'sub-ancient-period',
                title: 'Ancient Period',
                type: 'subtopic',
                status: 'revision',
                completed: true,
                revisionNeeded: true,
                description: 'Charyapada manuscripts and authors (Luipa, Kahnapa, Bhusukapa).',
                notes: 'Luipa wrote the first pada of Charyapada ("Kaa aa tarubara pancha bi dala"). Kahnapa wrote the maximum number of padas (13 padas).',
                subTasks: [
                  { id: 'st-1', title: 'Charyapada', completed: true, color: '#14b8a6' },
                  { id: 'st-2', title: 'Nath Literature', completed: true, color: '#f97316' }
                ],
                resources: [
                  { id: 'r6', type: 'youtube', title: 'Charyapada Video Lecture', url: 'https://youtube.com' }
                ]
              },
              {
                id: 'sub-medieval-period',
                title: 'Medieval Period',
                type: 'subtopic',
                status: 'not_started',
                completed: false,
                description: 'Mangalkavya (Manasamangal, Chandimangal, Annadamangal) and Vaishnava Padavali.',
                subTasks: [
                  { id: 'st-3', title: 'Mangalkavya', completed: false, color: '#64748b' },
                  { id: 'st-4', title: 'Krishnakavya', completed: false, color: '#64748b' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'goal-webdev',
    title: 'Full-Stack Web Development Roadmap',
    type: 'goal',
    category: 'Self-Learner',
    progress: 75,
    children: [
      {
        id: 'module-frontend',
        title: 'MODULE: React & TypeScript',
        type: 'module',
        progress: 80,
        children: [
          {
            id: 'topic-closures',
            title: 'JavaScript Closures & Lexical Scope',
            type: 'topic',
            status: 'completed',
            completed: true,
            iconType: 'box',
            description: "A closure is a function that has access to its outer function's scope, even after the outer function has finished executing.",
            notes: 'Closures preserve outer variables in memory. Used in data privacy/encapsulation, currying, and memoization.',
            codeSnippet: `function outerFunction(outerVariable) {
  return function innerFunction(innerVariable) {
    console.log("Outer: " + outerVariable + " Inner: " + innerVariable);
  };
}

const closure = outerFunction("Hello");
closure("World");`,
            resources: [
              { id: 'js-1', type: 'youtube', title: 'YouTube Tutorial: Closures Explained', url: 'https://youtube.com' },
              { id: 'js-2', type: 'mdn', title: 'MDN Article: Closures Deep Dive', url: 'https://developer.mozilla.org' },
              { id: 'js-3', type: 'stackoverflow', title: 'Stack Overflow Thread', url: 'https://stackoverflow.com' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'goal-bank',
    title: 'Bank Job & General Aptitude Track',
    type: 'goal',
    category: 'Job',
    progress: 40,
    children: [
      {
        id: 'module-math',
        title: 'MODULE: Quantitative Aptitude',
        type: 'module',
        progress: 40,
        children: [
          {
            id: 'topic-percentage',
            title: 'Percentage & Interest Math',
            type: 'topic',
            status: 'in_progress',
            progress: 40,
            iconType: 'box',
            description: 'Compound interest, profit/loss shortcuts, and ratio analysis.',
            notes: 'Formula: A = P(1 + r/n)^(nt). For profit/loss, always calculate percentage over cost price.',
            resources: [
              { id: 'b1', type: 'youtube', title: 'Bank Math Shortcuts Video', url: 'https://youtube.com' }
            ]
          }
        ]
      }
    ]
  }
];
