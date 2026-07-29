import { TopicNode } from '../types';

export const mockRoadmapData: TopicNode = {
  id: 'goal-1',
  title: 'BCS Preparation Goal: 65% Complete',
  type: 'goal',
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
          description: 'Study of ancient, medieval, and modern Bengali literature including major poets, novels, and historical texts.',
          codeSnippet: `// Bangla Literature Era Classification
const eras = [
  { name: "Ancient Period", range: "650 - 1200 AD", primaryText: "Charyapada" },
  { name: "Medieval Period", range: "1200 - 1800 AD", primaryText: "Mangalkavya" },
  { name: "Modern Period", range: "1800 - Present", primaryText: "Rabindranath & Nazrul" }
];`,
          resources: [
            { id: 'r1', type: 'youtube', title: 'YouTube Tutorial: Bangla Literature Overview', url: 'https://youtube.com' },
            { id: 'r2', type: 'mdn', title: 'MDN Article: Historical Context', url: 'https://developer.mozilla.org' },
            { id: 'r3', type: 'stackoverflow', title: 'Stack Overflow Thread', url: 'https://stackoverflow.com' },
          ]
        },
        {
          id: 'topic-grammar',
          title: 'Topic: Grammar',
          type: 'topic',
          status: 'not_started',
          iconType: 'box',
          description: 'Bangla Grammar rules: Shondhi, Shamas, Karok, and Bhabshomprosharon.',
          codeSnippet: `/* Grammar Rules Structure */
function validateShondhi(word1, word2) {
  return word1 + word2; // Combination logic
}`,
          resources: [
            { id: 'r4', type: 'youtube', title: 'YouTube Tutorial: Shondhi & Shamas Shortcuts', url: 'https://youtube.com' },
            { id: 'r5', type: 'mdn', title: 'Grammar Guide PDF', url: 'https://mdn.org' },
          ]
        },
        {
          id: 'topic-translation',
          title: 'Topic: Translation',
          type: 'topic',
          status: 'completed',
          completed: true,
          iconType: 'check',
          description: 'Translation techniques between English and Bengali for competitive exams.',
          children: [
            {
              id: 'sub-ancient-period',
              title: 'Ancient Period',
              type: 'subtopic',
              status: 'revision',
              completed: true,
              revisionNeeded: true,
              description: 'Detailed study of Charyapada manuscripts, authors, and linguistic traits of 8th to 12th century.',
              codeSnippet: `// Ancient Manuscripts Metadata
const charyapadaInfo = {
  discoveredBy: "Haraprasad Shastri",
  yearDiscovered: 1907,
  location: "Nepal Royal Library",
  totalPadas: 46.5
};`,
              resources: [
                { id: 'r6', type: 'youtube', title: 'YouTube Tutorial: Charyapada Deep Dive', url: 'https://youtube.com' },
                { id: 'r7', type: 'mdn', title: 'MDN Article: Ancient Texts Reference', url: 'https://developer.mozilla.org' },
                { id: 'r8', type: 'stackoverflow', title: 'Discussion Thread', url: 'https://stackoverflow.com' }
              ],
              subTasks: [
                { id: 'st-1', title: 'Charyapada', completed: true, color: '#14b8a6' },
                { id: 'st-2', title: 'Nath Literature', completed: true, color: '#f97316' }
              ]
            },
            {
              id: 'sub-medieval-period',
              title: 'Medieval Period',
              type: 'subtopic',
              status: 'not_started',
              completed: false,
              description: 'Medieval Bengali poetry including Srikrishnakirtan, Vaishnava Padavali, and Mangalkavya.',
              subTasks: [
                { id: 'st-3', title: 'Mangalkavya', completed: false, color: '#64748b' },
                { id: 'st-4', title: 'Krishnakavya', completed: false, color: '#64748b' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'module-javascript',
      title: 'MODULE: JavaScript Core',
      type: 'module',
      progress: 80,
      children: [
        {
          id: 'topic-closures',
          title: 'JavaScript Closures',
          type: 'topic',
          status: 'completed',
          completed: true,
          iconType: 'box',
          description: "A closure is a function that has access to its outer function's scope, even after the outer function has finished executing.",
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
};
