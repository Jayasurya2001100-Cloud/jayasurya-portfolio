export type PortfolioEntry = { title: string; details: string[]; images?: string[] }
export type PortfolioSection = { title: string; entries: PortfolioEntry[] }

export const speakingPortfolio: PortfolioSection[] = [
  {
    title: 'Microsoft Community & Technology Sessions',
    entries: [
      { title: 'Global AI Bootcamp', details: ['Topic: Azure OpenAI, Prompt Engineering and Generative AI.', 'Location: India.', 'Date: To be confirmed.'] },
      { title: 'India Cloud Security Summit', details: ['Topic: Microsoft Purview, Data Governance and Security.', 'Mode: Online.', 'Date: July 2025.'] },
      { title: 'Azure AI Seminar Series – Session 1', details: ['Topic: What is Azure AI? Overview and Use Cases.', 'Date: To be confirmed.'] },
      { title: 'Azure AI Seminar Series – Session 6', details: ['Topic: Conversational AI with Azure OpenAI and Language Services.', 'Date: 6 September 2025.'] },
    ],
  },
  {
    title: 'Institutional Speaking Engagements & Workshops',
    entries: [
      { title: 'KSR College of Arts and Science – INSTIA-25', details: ['Topic: Azure AI Foundry and AI Innovations.', 'Location: Tamil Nadu, India.', 'Date: To be confirmed.'] },
      { title: 'Arulmigu Arthanareeswarar College', details: ['Topic: Azure AI Studio Workshop.', 'Location: Tamil Nadu, India.', 'Date: To be confirmed.'] },
      { title: 'Holy Cross College', details: ['Topic: Machine Learning – ICT Academy Power Seminar.', 'Location: Nagercoil, Tamil Nadu.', 'Date: 12 August 2025.'] },
      { title: 'Sona College of Arts and Science – Department of Commerce (CA)', details: ['Topic: From Ideas to Intelligent Agents with Copilot Studio and Azure AI Foundry.', 'Location: Salem, Tamil Nadu.', 'Date: 18 August 2025.'] },
      { title: "St. Xavier's Catholic College of Engineering – ICT Academy Power Seminar", details: ['Topic: Data Science and Azure Analytics.', 'Location: Tamil Nadu, India.', 'Date: To be confirmed.'] },
      { title: 'aMP Conference', details: ['Topic: Copilot for Dynamics 365 – Marketing and Supply Chain Management.', 'Location: Mumbai, India.', 'Date: To be confirmed.'] },
    ],
  },
  {
    title: 'ICT Academy – Virtual Power Seminars (2026)',
    entries: [
      { title: 'Virtual Power Seminar – Edition No. 3768', details: ['Topic: Applications of Data Science.', 'Institution: Sri Sarada College for Women (Autonomous).', 'Location: Tirunelveli, Tamil Nadu.', 'Date: 10 August 2026.', 'Mode: Online.', 'Timing: 10:30 AM – 11:30 AM.', 'Participants: Not specified.'] },
      { title: 'Virtual Power Seminar No. 3,800', details: ['Topic: Applications of Machine Learning.', 'Institution: A.V.C. College (Autonomous).', 'Location: Mannampandal, Mayiladuthurai, Tamil Nadu.', 'Date: 20 August 2026.', 'Mode: Online.', 'Timing: 10:30 AM – 11:30 AM.', 'Participants: Not specified.'] },
      { title: 'Power Seminar – Resource Person', details: ['Topic: Applications of Data Science.', 'Institution: Infant Jesus College of Arts and Science for Women.', 'Location: Kanyakumari, Tamil Nadu.', 'Date: 11 September 2026 (Friday).', 'Mode: Online.', 'Timing: Not specified.', 'Participants: Not specified.'] },
    ],
  },
  {
    title: 'International Conference',
    entries: [
      { title: 'CFS Modern Work Conference 2026 – Microsoft Malaysia', details: ['Topic: Beyond Copilot: Building Autonomous Enterprise Workflows with Microsoft 365 Copilot, Copilot Studio & Azure.', 'Venue: Level 18, Menara Shell.', 'Location: Kuala Lumpur, Malaysia.', 'Date: 1 October 2026.', 'Track: IT Pro.', 'Mode: In-person.', 'Focus: Autonomous enterprise workflows, Microsoft 365 Copilot, Copilot Studio and Azure.'], images: ['/photos/kl-1.png', '/photos/kl-2.png', '/photos/kl-3.png', '/photos/kl-4.png', '/photos/kl-5.png', '/photos/kl-6.png'] },
    ],
  },
  {
    title: 'Published Sessionize Sessions',
    entries: [
      { title: 'Harnessing Microsoft Copilot Studio for Advanced Bot Building and Automation', details: ['Focus: Conversational AI, bot development, workflow automation and enterprise integrations.'] },
      { title: 'Simplifying Data Governance with Microsoft Purview', details: ['Focus: Data discovery, classification, governance and compliance.'] },
    ],
  },
]

export const speakingDomains = [
  'Microsoft Copilot and Microsoft 365 Copilot',
  'Microsoft Copilot Studio and Power Platform',
  'Power Apps and Power Automate',
  'Azure AI Foundry and Azure OpenAI',
  'Generative AI and Prompt Engineering',
  'Agentic AI and Multi-Agent Architectures',
  'Data Science and Machine Learning',
  'Microsoft Security Copilot and Microsoft Sentinel',
  'Microsoft Purview and Data Governance',
  'Enterprise AI Solutions and Automation',
  'Conversational AI and Intelligent Applications',
]
