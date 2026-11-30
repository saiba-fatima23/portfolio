
import type { PortfolioData } from '../types/portfolio';
import { createProjectBannerSvg } from '../utils/projectArtwork';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  defaultTheme: 'cosmic-violet',

  profile: {
    name: 'Saiba Fatima',
    role: 'AI Engineer & Canva Expert',
    headline: 'Building Intelligent Systems. Creating Beyond Limits.',
    shortIntro:
      'Computer Science undergraduate passionate about Agentic AI, Generative AI, Machine Learning, Computer Vision, and creative software development.',
    location: 'Multan, Pakistan',
    availability:
      'Open to AI Opportunities, Collaborations & Creative Projects',

    aboutLead:
      'I am a Computer Science undergraduate interested in Artificial Intelligence, intelligent systems, and creative technology. I enjoy turning ideas into practical digital solutions through AI, software development, and design.',

    aboutStory: [
      'My journey in Computer Science is driven by curiosity, continuous learning, and a passion for building useful technology.',
      'I explore Agentic AI, Generative AI, Machine Learning, Computer Vision, Large Language Models, and Prompt Engineering to understand how intelligent systems can solve real-world problems.',
      'Alongside AI, I work on web and mobile application development and enjoy Canva and graphic design. I believe technical knowledge and creativity can come together to create meaningful digital experiences.',
    ],

    researchPillars: [
      {
        title: 'Agentic & Generative AI',
        description:
          'Exploring intelligent agents, AI workflows, Large Language Models, and generative AI applications.',
      },
      {
        title: 'Machine Learning & Computer Vision',
        description:
          'Learning and developing practical AI solutions using machine learning and computer vision concepts.',
      },
      {
        title: 'Development & Creative Design',
        description:
          'Building web and mobile applications while combining programming skills with Canva and visual design.',
      },
    ],
  },

  avatar: {
    mode: 'parametric',
    skinTone: '#F0C4B0',
    eyeColor: '#7C3AED',
    hairColor: '#191332',
    hairStyle: 'long-wave',
    hijabStyle: 'chiffon-drape',
    hijabColor: '#26174A',
    maskStyle: 'none',
    outfit: 'ai-research-blazer',
    expression: 'friendly',
    pose: 'three-quarter',
    glasses: false,
    auraSeed: 7,
  },

  savedAvatars: [
    {
      id: 'preset-saiba-hijab',
      label: 'Chiffon Hijab • AI Blazer',
      createdAt: '2026-11-30T10:00:00.000Z',
      config: {
        mode: 'parametric',
        skinTone: '#F0C4B0',
        eyeColor: '#7C3AED',
        hairColor: '#191332',
        hairStyle: 'long-wave',
        hijabStyle: 'chiffon-drape',
        hijabColor: '#26174A',
        maskStyle: 'none',
        outfit: 'ai-research-blazer',
        expression: 'friendly',
        pose: 'three-quarter',
        glasses: false,
        auraSeed: 7,
      },
    },
  ],

  skills: [
    {
      id: 'skill-agentic-ai',
      name: 'Agentic AI',
      category: 'Agentic AI',
      contextBadge: 'Core Interest',
      summary:
        'Exploring autonomous AI agents, agent workflows, and intelligent task automation.',
      ecosystem: [],
    },
    {
      id: 'skill-generative-ai',
      name: 'Generative AI',
      category: 'Artificial Intelligence',
      contextBadge: 'AI Development',
      summary:
        'Understanding and applying generative AI concepts and Large Language Models.',
      ecosystem: [],
    },
    {
      id: 'skill-machine-learning',
      name: 'Machine Learning',
      category: 'Machine Learning',
      contextBadge: 'AI & Data',
      summary:
        'Working with machine learning concepts and exploring practical AI applications.',
      ecosystem: [],
    },
    {
      id: 'skill-computer-vision',
      name: 'Computer Vision',
      category: 'Artificial Intelligence',
      contextBadge: 'Applied AI',
      summary:
        'Exploring visual recognition and camera-based AI applications.',
      ecosystem: [],
    },
    {
      id: 'skill-llm',
      name: 'Large Language Models',
      category: 'Artificial Intelligence',
      contextBadge: 'AI Concepts',
      summary:
        'Learning about LLM capabilities, applications, and prompt-based interactions.',
      ecosystem: [],
    },
    {
      id: 'skill-prompt-engineering',
      name: 'Prompt Engineering',
      category: 'Artificial Intelligence',
      contextBadge: 'AI Workflows',
      summary:
        'Designing and improving prompts for more useful and structured AI outputs.',
      ecosystem: [],
    },
    {
      id: 'skill-web-development',
      name: 'Web Development',
      category: 'Frontend Development',
      contextBadge: 'Software Development',
      summary:
        'Developing web-based interfaces and applications.',
      ecosystem: [],
    },
    {
      id: 'skill-app-development',
      name: 'Mobile App Development',
      category: 'Mobile Development',
      contextBadge: 'Application Development',
      summary:
        'Exploring the development of mobile applications and user-focused experiences.',
      ecosystem: [],
    },
    {
      id: 'skill-programming',
      name: 'Programming',
      category: 'Programming',
      contextBadge: 'Computer Science',
      summary:
        'Applying programming and problem-solving skills to software projects.',
      ecosystem: ['Python', 'C++', 'JavaScript'],
    },
    {
      id: 'skill-canva',
      name: 'Canva & Graphic Design',
      category: 'Creative Design',
      contextBadge: 'Creative Skills',
      summary:
        'Creating visual content and designs using Canva and graphic design principles.',
      ecosystem: ['Canva'],
    },
  ],

  projects: [
    {
      id: 'project-sign-a-voice',
      slug: 'sign-a-voice',
      title: 'Sign-A-Voice',
      tagline: 'AI-powered sign language interpretation.',
      category: 'AI/ML',
      image: createProjectBannerSvg(
        'Sign-A-Voice',
        'AI/ML',
        '#A78BFA',
        '#60A5FA',
        1
      ),
      description:
        'A Pakistan Sign Language interpreter concept that uses a camera-based interface to interpret signs and make communication more accessible through text and speech.',
      problemStatement:
        'Communication can be challenging for people who use sign language when interacting with people who do not understand it.',
      proposedSolution:
        'An AI-based sign language interpretation system designed to recognize signs and communicate their meaning through text and speech.',
      technologies: [],
      features: [
        'Camera-based sign language interpretation concept',
        'Text-based interpretation',
        'Text-to-speech communication',
      ],
      githubUrl: '',
      liveDemoUrl: '',
      year: 'Not specified',
      status: 'Research Prototype',
    },
    {
      id: 'project-car-racing',
      slug: '2d-car-racing-game',
      title: '2D Car Racing Game',
      tagline: 'A 2D racing game project.',
      category: 'Other Projects',
      image: createProjectBannerSvg(
        '2D Car Racing Game',
        'Other Projects',
        '#E879F9',
        '#60A5FA',
        2
      ),
      description:
        'A 2D car racing game developed as a software project.',
      problemStatement:
        'A game development project focused on creating a simple 2D racing experience.',
      proposedSolution:
        'A 2D racing game with a straightforward gameplay concept.',
      technologies: [],
      features: [],
      githubUrl: '',
      liveDemoUrl: '',
      year: 'Not specified',
      status: 'Research Prototype',
    },
  ],

  certificates: [
    {
      id: 'cert-pakangels-agentic',
      title: 'Agentic AI Top Performer Award',
      issuer: 'PakAngels',
      issueDate: 'Not specified',
      domain: 'AI/ML',
      fileDataUrl:
        '/certificates/PakAngels%20Agentic%20AI%20.jpeg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'cert-pakangels-genai',
      title: 'Generative AI Top Performer Award',
      issuer: 'PakAngels',
      issueDate: 'Not specified',
      domain: 'AI/ML',
      fileDataUrl:
        '/certificates/PakAngels%20Gen%20AI.jpeg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'cert-alibaba-ai',
      title: 'Alibaba Cloud AI Hackathon',
      issuer: 'Alibaba Cloud',
      issueDate: 'Not specified',
      domain: 'Achievement',
      fileDataUrl:
        '/certificates/Alibaba%20Cloud%20AI%20Hackathon.jpeg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'cert-nasa-space-apps',
      title: 'NASA Space Apps Challenge',
      issuer: 'NASA Space Apps Challenge',
      issueDate: '2026',
      domain: 'Achievement',
      fileDataUrl:
        '/certificates/NASA%20Space%20Challange%202026.jpeg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'cert-hackerrank-orchestrate',
      title: 'HackerRank Orchestrate',
      issuer: 'HackerRank',
      issueDate: 'Not specified',
      domain: 'Achievement',
      fileDataUrl:
        '/certificates/HackerRank%20Orchestrate%20.jpeg',
      mimeType: 'image/jpeg',
    },
    {
      id: 'cert-nylp',
      title: 'NYLP X AI Hackathon',
      issuer: 'NYLP',
      issueDate: 'Not specified',
      domain: 'Achievement',
      fileDataUrl:
        '/certificates/NYLP%20X%20AI%20Hackathon%20.jpeg',
      mimeType: 'image/jpeg',
    },
  ],

  achievements: [
    {
      id: 'achievement-nasa',
      title: 'NASA Space Apps Challenge',
      organization: 'NASA',
      date: '2026',
      type: 'Hackathon',
      location: 'International',
      description:
        'Participated in NASA Space Apps Challenge 2026 as a member of team Lunar Flames.',
      highlights: [
        'Participated in a global space-focused hackathon',
        'Earned the Galactic Problem Solver certificate',
      ],
      certificateId: 'cert-nasa-space-apps',
    },
    {
      id: 'achievement-hackerrank',
      title: 'HackerRank Orchestrate',
      organization: 'HackerRank',
      date: 'Not specified',
      type: 'Hackathon',
      location: 'Online',
      description:
        'Participated in the HackerRank Orchestrate AI agent hackathon.',
      highlights: [
        'Participated in an AI agent-focused hackathon',
      ],
      certificateId: 'cert-hackerrank-orchestrate',
    },
    {
      id: 'achievement-alibaba',
      title: 'Alibaba Cloud AI Hackathon',
      organization: 'Alibaba Cloud',
      date: 'Not specified',
      type: 'Hackathon',
      location: 'Lahore, Pakistan',
      description:
        'Received a Certificate of Participation in the Lahore Regional Technical Evaluation.',
      highlights: [
        'Participated in the Lahore regional technical evaluation',
      ],
      certificateId: 'cert-alibaba-ai',
    },
    {
      id: 'achievement-nylp',
      title: 'NYLP X AI Hackathon',
      organization: 'NYLP',
      date: 'Not specified',
      type: 'Hackathon',
      location: 'Not specified',
      description:
        'Participated in the NYLP X AI Hackathon.',
      highlights: [],
      certificateId: 'cert-nylp',
    },
    {
      id: 'achievement-agentic-award',
      title: 'Agentic AI Top Performer Award',
      organization: 'PakAngels',
      date: 'Not specified',
      type: 'Award',
      location: 'Not specified',
      description:
        'Recognized as a top performer in the PakAngels Agentic AI programme.',
      highlights: [
        'Top Performer Award in Agentic AI',
      ],
      certificateId: 'cert-pakangels-agentic',
    },
    {
      id: 'achievement-genai-award',
      title: 'Generative AI Top Performer Award',
      organization: 'PakAngels',
      date: 'Not specified',
      type: 'Award',
      location: 'Not specified',
      description:
        'Recognized as a top performer in the PakAngels Generative AI programme.',
      highlights: [
        'Top Performer Award in Generative AI',
      ],
      certificateId: 'cert-pakangels-genai',
    },
    {
      id: 'achievement-alkhidmat-1',
      title: 'Summer Internship',
      organization: 'Alkhidmat Foundation',
      date: 'June – July 2026',
      type: 'Internship',
      location: 'Remote',
      description:
        'Completed a six-week social internship with Alkhidmat Foundation.',
      highlights: [
        'Six-week internship',
        'Remote participation',
      ],
    },
    {
      id: 'achievement-alkhidmat-2',
      title: 'Volunteer Department Internship',
      organization: 'Alkhidmat Foundation',
      date: 'August – September 2026',
      type: 'Internship',
      location: 'Women Centre, Multan',
      description:
        'Completed a four-week onsite internship with the Volunteer Department.',
      highlights: [
        'Four-week internship',
        'Onsite experience at Women Centre Multan',
      ],
    },
  ],

  education: [
    {
      id: 'education-wum',
      institution: 'The Women University Multan',
      degreeOrTitle: 'BS Computer Science',
      period: '2023 – 2027',
      type: 'University',
      location: 'Main Branch, Multan, Pakistan',
      description:
        'Undergraduate Computer Science programme focused on computing, programming, software development, and emerging technologies.',
      courseworkOrTopics: [
        'Computer Science',
        'Programming',
        'Artificial Intelligence',
        'Machine Learning',
        'Software Development',
      ],
    },
  ],

  socials: {
    email: 'fatimakhan232006@gmail.com',
    github: 'https://github.com/saiba-fatima23',
    linkedin: 'https://www.linkedin.com/in/saiba-fatima-8825b640a',
    twitter: 'https://x.com/Bebo_SF',
    huggingface: '',
    scholar: '',
  },
};
