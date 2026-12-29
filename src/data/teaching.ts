import type { IconName } from './icons';

const aiCourse = 'https://apps.ucu.edu.ua/it-and-decision-analytics/courses-ba/shtuchnyy-intelekt/';

/** `part` names the part of the course taught; without `url` the card is not a link. */
export const courses: { title: string; part?: string; note: string; link?: string; url?: string; icon: IconName }[] = [
  {
    title: 'Advanced NLP',
    part: 'Taught the “RAG and Agents” module',
    note: "Ukrainian Catholic University · Master's program in Data Science · December 2026",
    icon: 'chat',
  },
  { title: 'Artificial Intelligence', note: "Ukrainian Catholic University · Bachelor's program · Autumn 2026", link: 'Course page', url: aiCourse, icon: 'chip' },
  {
    title: 'Advanced NLP',
    part: 'Taught the “RAG and Agents” module',
    note: "Ukrainian Catholic University · Master's program in Data Science · December 2025",
    icon: 'chat',
  },
  { title: 'Artificial Intelligence', note: "Ukrainian Catholic University · Bachelor's program · Autumn 2025", link: 'Course page', url: aiCourse, icon: 'chip' },
  {
    title: 'NLP: From Classical Roots to Generative AI',
    note: 'Ukrainian Catholic University · Spring 2025',
    link: 'Course recordings',
    url: 'https://youtube.com/playlist?list=PLr1w0qwTp9lC7O7AvCIat1YikHKPRywoh&si=tGCOFNVIk0QFIkA-',
    icon: 'chat',
  },
  { title: 'Artificial Intelligence', note: "Ukrainian Catholic University · Bachelor's program · Autumn 2024", link: 'Course page', url: aiCourse, icon: 'chip' },
];

/** `work` holds HTML paragraphs. */
export const mentoring: { year: string; students: { name: string; level: string; badge: string; work: string[] }[] }[] = [
  {
    year: '2025/26',
    students: [
      {
        name: 'Anastasiia Martsinkovska',
        level: 'Undergraduate',
        badge: "Bachelor's Thesis",
        work: ['Supervisor, guiding research design and execution. Co-supervised with <a href="https://www.trokhymovych.com/" target="_blank">Mykola Trokhymovych↗</a>. Thesis: <em>"Towards Iterative Readability-Controlled Text Simplification"</em> <a href="https://er.ucu.edu.ua/items/879e46fd-03db-4942-a83c-4fd45f388a0c" target="_blank" aria-label="Thesis">↗</a>'],
      },
      {
        name: 'Marta Sumyk',
        level: 'Undergraduate',
        badge: "Bachelor's Thesis & Co-Author",
        work: [
          'Supervisor, guiding research design and execution. Thesis: <em>"Reinforcement Learning with Autonomous Feedback for Computer Use Agents"</em> <a href="https://er.ucu.edu.ua/items/a0e69dcc-1850-451a-b225-e797863eec05" target="_blank" aria-label="Thesis">↗</a>',
          'Co-author of workshop paper AAAI 2026 Workshop on Trust and Control in Agentic AI (TrustAgent). Paper: <em>"Are We Done Yet?": A Vision-Based Judge for Autonomous Task Completion of Computer Use Agents"</em> <a href="https://arxiv.org/abs/2511.20067" target="_blank">arxiv↗</a> <a href="/pdf/poster-aaai.pdf" target="_blank">poster↗</a> <a href="https://trustagenticai.github.io/AAAI2026/paper.html" target="_blank">TrustAgent↗</a>',
          'Co-author of workshop paper (GLOW @ IJCAI-ECAI 2026). Paper: <em>"Reinforcement Learning for Computer-Use Agents with Autonomous Evaluation"</em> <a href="https://arxiv.org/abs/2606.24515" target="_blank">arxiv↗</a> <a href="https://glow-ijcai-2026.github.io/glow-ijcai-2026/" target="_blank">GLOW↗</a>',
        ],
      },
      {
        name: 'Radomyr Husiev',
        level: 'Undergraduate',
        badge: "Bachelor's Thesis",
        work: ['Supervisor, guiding research design and execution. Co-supervised with Oleg Farenyuk. Thesis: <em>"Autonomous Ground Navigation and Dynamic Obstacle Avoidance for Husky Robot in Pedestrian Areas"</em>&nbsp;<a href="https://er.ucu.edu.ua/items/bb18889b-9494-4b47-83a0-01174bb13387" target="_blank" aria-label="Thesis">↗</a>'],
      },
    ],
  },
  {
    year: '2024/25',
    students: [
      {
        name: 'Akhynko Kateryna',
        level: 'Undergraduate',
        badge: "Bachelor's Thesis & UNLP 2025",
        work: [
          'Supervisor, guiding research design and execution. Thesis: <em>"Detecting Manipulative Narratives in Social Media"</em> <a href="https://er.ucu.edu.ua/items/c2c449cb-b1c5-4e73-aa4e-c01347dbc61d" target="_blank" aria-label="Thesis">↗</a>',
          'Co-author of related workshop paper. Paper: <em>"Hidden Persuasion: Detecting Manipulative Narratives on Social Media During the 2022 Russian Invasion of Ukraine"</em> <a href="https://doi.org/10.18653/v1/2025.unlp-1.19" target="_blank" aria-label="Paper">↗</a>',
        ],
      },
      {
        name: 'Skoropad Maryana',
        level: 'Undergraduate',
        badge: "Bachelor's Thesis",
        work: ['Supervisor, guiding research design and execution. Thesis: <em>"On Ways to Optimize A/B Testing in Low-conversion Marketing Funnels"</em> <a href="https://er.ucu.edu.ua/items/4e988f16-e763-4d02-8507-4c7078051aa4" target="_blank" aria-label="Thesis">↗</a>'],
      },
    ],
  },
];
