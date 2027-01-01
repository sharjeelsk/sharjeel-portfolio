import altriumPoster from '../assets/project-images/altrium-intake.webp?url';
import altriumClip from '../assets/project-images/altrium-intake.mp4?url';
import altriumCompare from '../assets/project-images/altrium-compare.webp?url';
import cashx from '../assets/project-images/cashx.webp?url';
import cleverpe from '../assets/project-images/cleverpe.webp?url';
import zeetv from '../assets/project-images/zeetv.webp?url';
import tgcrypt from '../assets/project-images/tgcrypt.webp?url';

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
    stats: ['~60% faster deployments', '40% faster issue resolution'],
    // Alpha Cash belongs to Alpha Modus. Its terms bar reusing its logo, images or
    // copy without written permission, so keep this to plain text and a link.
    followUp: {
      title: 'What came next: Alpha Cash',
      text: 'In July 2025, Nasdaq-listed Alpha Modus announced an exclusive US licence for CashX kiosks and apps. That agreement ended in September 2025, and Alpha Modus launched its own cash access service, Alpha Cash, in July 2026.',
      points: [
        { title: 'App and prepaid card', text: 'Deposit checks from a phone, then spend with a virtual or physical prepaid Mastercard.' },
        { title: 'Retail kiosks', text: 'Load cash and deposit checks in store. The rollout started in Texas.' },
        { title: 'Everyday services', text: 'Send money, top up phones and buy gift cards, without needing a traditional bank account.' },
      ],
      link: { label: 'Visit Alpha Cash', url: 'https://www.alphacash.ai/' },
      source: {
        label: 'Read the 2025 licence announcement',
        url: 'https://www.globenewswire.com/news-release/2025/07/23/3120226/0/en/Alpha-Modus-NASDAQ-AMOD-Secures-Exclusive-National-Rights-to-Deploy-CashXAI-s-AI-Driven-Financial-Kiosks-Aimed-to-Serve-60M-Underbanked-in-America.html',
      },
      note: 'My work was on CashX. Alpha Cash is owned and operated by Alpha Modus, and this site is not affiliated with or endorsed by it.',
    },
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
