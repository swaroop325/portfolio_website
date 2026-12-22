// What backs each skill area. Hand-mapped: a badge counts once, in the area it
// says most about. CommonJS so node:test can load it.
// badges: exact Credly / Accredible names, strongest first.
// projects: titles from portfolioData.js. repos: names from generated/repos.json.
// tech: entries of `technologies` in portfolioData.js that show the area was used in a role.
const SKILL_AREAS = [
  {
    title: 'AI and generative AI',
    tools: 'Bedrock, LLMs, RAG, agents, LangChain, MLOps',
    badges: [
      'AWS Certified Generative AI Developer - Professional',
      'AWS Certified AI Business Strategist',
      'AWS Certified AI Practitioner',
      'AWS Partner: Forward Deployed Engineer (FDE) - Advanced',
      'AWS Partner: Forward Deployed Engineer (FDE) - Validated',
      'AWS Agentic AI Demonstrated',
      'AWS MLOps Demonstrated',
      'AWS Partner: Agentic AI Technical Learning Plan Assessment - Training Badge',
      'AWS Partner: Agentic AI Essentials - Training Badge',
      'API Deployment Practitioner',
      'Agents and Workflows',
      'Applied AI Foundations',
      'AI Foundations',
      'OpenAI Foundational Knowledge',
      'Build With AI - OpenAI API Pathway Completion',
      'Microsoft Certified: Azure AI Fundamentals',
    ],
    projects: ['PR-Agent and myTechLead', 'Talent Acquisition Portal'],
    repos: ['SandraCore', 'S.U.N.D.A.Y', 'cv-processor'],
    tech: ['AI/ML', 'GenAI', 'AWS Bedrock'],
  },
  {
    title: 'Cloud architecture',
    tools: 'AWS, Azure, Lambda, ECS, RDS, system design',
    badges: [
      'AWS Certified Solutions Architect - Professional',
      'AWS Certified Solutions Architect - Associate',
      'AWS Certified Developer - Associate',
      'AWS Certified Cloud Practitioner',
      'AWS Serverless Demonstrated',
      'AWS Knowledge: Architecting (Retired)',
      'AWS Knowledge: Cloud Essentials - Training Badge',
      'Microsoft Certified: Azure Fundamentals',
    ],
    projects: ['CLOUDBOX', 'SG Secure, CRISP, CPF Board, GRL@PA'],
    repos: ['llmonaws', 'control-tower-setup'],
    tech: ['AWS', 'Azure'],
  },
  {
    title: 'Automation and integration',
    tools: 'Workato, RESTful APIs',
    badges: [
      'Enterprise Automation with Workato', 'Automation Pro III', 'Automation Pro II', 'Automation Pro I',
      'Workato Foundations Level 2', 'Workato Foundations Level 1',
    ],
    projects: [],
    repos: [],
    tech: [],
  },
  {
    title: 'Data',
    tools: 'PostgreSQL, MySQL, MongoDB, DynamoDB, Redis',
    badges: [
      'AWS Databases for Agentic AI Demonstrated', 'AWS Data Streaming Demonstrated', 'AWS Data Lakehouse Demonstrated',
      'AWS Data Visualization Demonstrated', 'Microsoft Certified: Azure Data Fundamentals',
    ],
    projects: [],
    repos: ['cv-processor'],
    tech: ['MongoDB'],
  },
  {
    title: 'Security',
    tools: 'Cloud security, incident response, IM8 compliance',
    badges: [
      'AWS Certified Security - Specialty', 'AWS Securing Agent Identities Demonstrated', 'AWS Incident Response Demonstrated',
      'Microsoft Certified: Security, Compliance, and Identity Fundamentals',
    ],
    projects: ['CLOUDBOX'],
    repos: [],
    tech: [],
  },
  {
    title: 'DevOps and Kubernetes',
    tools: 'Terraform, CDK, Docker, EKS, CI/CD',
    badges: [
      'AWS Certified CloudOps Engineer - Associate', 'KCSA: Kubernetes and Cloud Native Security Associate',
      'KCNA: Kubernetes and Cloud Native Associate',
    ],
    projects: ['CLOUDBOX', 'SG Secure, CRISP, CPF Board, GRL@PA'],
    repos: ['llmonaws'],
    tech: ['DevOps', 'CDKTF', 'Terraform', 'Docker', 'Kubernetes', 'GitLab CI/CD', 'CI/CD'],
  },
  {
    title: 'Networking',
    tools: 'AWS networking, application networking',
    badges: ['AWS Certified Advanced Networking - Specialty', 'AWS Application Networking Demonstrated'],
    projects: [],
    repos: [],
    tech: [],
  },
  {
    title: 'Full-stack development',
    tools: 'React, React Native, TypeScript, Node.js, Python, Go',
    badges: [],
    projects: ['Healthy365', 'MVX HTX', 'SHARE HTX', 'CarePlixVitals SDK'],
    repos: [],
    tech: ['React', 'React Native', 'Angular', 'Node.js', 'TypeScript', 'JavaScript'],
  },
];

module.exports = { SKILL_AREAS };
