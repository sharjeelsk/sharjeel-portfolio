// Roles from the resume, newest first. Client names are left generic on purpose.
export const roles = [
  {
    title: 'Senior Software Engineer',
    company: 'Rang Infosoft',
    period: 'Jan 2026 – Present',
    context: 'Global consulting client, life sciences programme',
    points: [
      'Built Codex skills that give the AI coding agent lasting context on a large codebase, covering auth and token handling, middleware and service conventions, so it writes code that fits the existing architecture.',
      'Almost all Codex-written code on the programme now runs through those skills, and data engineers ship backend features without having to learn token decoding or middleware wiring.',
      'Build features across 15+ FastAPI microservices and micro-frontend React apps in a regulated, audit-driven environment. Shipped a production feature in the first week.',
    ],
  },
  {
    title: 'Engineering Team Lead',
    company: 'AT20 AI',
    period: 'Feb 2024 – Jan 2026',
    products: [
      {
        name: 'Altrium AI',
        summary: 'Multi-agent financial copilot',
        points: [
          'Architected and shipped Router, Discovery and Chat agents on CrewAI for mutual fund discovery and advisory.',
          'Built the RAG layer over 100+ fund documents, reaching 95% query accuracy in semantic search.',
        ],
      },
      {
        name: 'CashX',
        summary: 'Cash digitization platform',
        points: [
          'Led the end-to-end build across kiosks, mobile apps and a back-office system.',
          'Shipped Docker microservices on AWS with CI/CD, for about 60% faster deployments and 40% faster issue resolution.',
        ],
      },
    ],
  },
  {
    title: 'Engineering Team Lead',
    company: 'CleverPe Technologies',
    period: 'Jul 2022 – Feb 2024',
    points: [
      'Led a 20-engineer team delivering 4 production fintech apps (BNPL and No-Cost EMI) for 130K+ users, 9.5K+ merchants and 19.5K+ orders.',
      'Architected high-throughput REST APIs with fault-tolerant payment, onboarding and credit-eligibility flows that held up at peak traffic.',
      'Ran code reviews, sprint planning, release management and hands-on mentorship.',
    ],
  },
  {
    title: 'Founder & Lead Engineer',
    company: 'TechGeeksFirm',
    period: 'Apr 2020 – Jul 2022',
    points: [
      'Founded a consultancy that shipped 6+ production products for clients in logistics, social media, finance and AI.',
      'Delivered CourierPlus, a logistics tracking system for a Nigerian client, with real-time tracking and role-based access.',
      'Built an intruder-detection mobile app with a custom CNN for real-time face recognition.',
      'Scaled a vaccination-drive app for Zee TV’s COVID-19 campaign, migrating its infrastructure live under sudden traffic.',
    ],
  },
];
