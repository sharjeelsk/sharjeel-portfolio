import altriumPoster from '../assets/project-images/altrium-intake.webp';
import altriumClip from '../assets/project-images/altrium-intake.mp4';
import altriumCompare from '../assets/project-images/altrium-compare.webp';
import cashx from '../assets/project-images/cashx.webp';
import cleverpe from '../assets/project-images/cleverpe.webp';
import zeetv from '../assets/project-images/zeetv.webp';
import tgcrypt from '../assets/project-images/tgcrypt.webp';

export const featuredProjects = [
  {
    name: 'Altrium AI',
    category: 'Multi-Agent AI',
    stack: 'CrewAI, GPT-4o, Pinecone, FastAPI, React, TypeScript',
    description:
      'A financial copilot that helps advisors find, question and compare investment funds for each client. I architected it and delivered the full product, from the agents and document pipeline to the interface.',
    video: { src: altriumClip, poster: altriumPoster, label: 'Altrium client questionnaire with the assistant explaining each choice' },
    still: { src: altriumCompare, alt: 'Altrium fund comparison listing key differences and a recommendation by investor type' },
    highlights: [
      { title: 'Client profiling', text: 'A 7-step questionnaire covers risk, horizon and goals, with an assistant on hand to explain each choice.' },
      { title: 'Fund discovery', text: 'The answers become a discovery prompt, and the agents return funds that match the client.' },
      { title: 'Cited answers', text: 'Advisors ask about a fund and get answers that point back to the source document.' },
      { title: 'Side-by-side comparison', text: 'Two funds compared on performance, strategy and risk, with a suggestion by investor type.' },
    ],
    stats: ['95% query accuracy', '100+ fund documents', 'Router, Discovery and Chat agents'],
  },
  {
    name: 'CashX',
    category: 'Fintech Platform',
    stack: 'Node.js, Express, MongoDB, PostgreSQL, React, AWS',
    description:
      'A platform that digitizes cash for underbanked users across kiosks, mobile apps and a back-office system. I led the end-to-end build, including real-time cash loading, settlements and kiosk-level access control.',
    image: { src: cashx, alt: 'CashX website and mobile app' },
    milestone: {
      text: 'Licensed in the US by Nasdaq-listed Alpha Modus in 2025.',
      linkLabel: 'Read the announcement',
      url: 'https://www.globenewswire.com/news-release/2025/07/23/3120226/0/en/Alpha-Modus-NASDAQ-AMOD-Secures-Exclusive-National-Rights-to-Deploy-CashXAI-s-AI-Driven-Financial-Kiosks-Aimed-to-Serve-60M-Underbanked-in-America.html',
    },
    stats: ['~60% faster deployments', '40% faster issue resolution'],
    url: 'https://cashx.ai/',
  },
];

export const otherProjects = [
  {
    name: 'CleverPe',
    image: cleverpe,
    url: 'https://cleverpe.com/',
    category: 'BNPL Fintech',
    stack: 'React, Node.js, MongoDB',
    description:
      'Four production apps for Buy Now, Pay Later and No-Cost EMI, built with a 20-engineer team I led. They served 130K+ users and 9.5K+ merchants.',
  },
  {
    name: 'Zee TV Vaccination Campaign',
    image: zeetv,
    url: 'https://zeevaccination.vercel.app/',
    category: 'High-Traffic Campaign',
    stack: 'Web app, live infrastructure migration',
    description:
      'A vaccination-drive app for Zee TV’s COVID-19 campaign. Traffic jumped to hundreds of GBs, and I moved its infrastructure while it stayed live.',
  },
  {
    name: 'TgCrypt',
    image: tgcrypt,
    url: 'https://tgcrypt.vercel.app/',
    category: 'Web3',
    stack: 'MERN, blockchain APIs',
    description:
      'Wallet-to-wallet crypto transfers with a clean interface, validation at each step and real-time transaction tracking.',
  },
];
