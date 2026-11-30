export interface PlanetNavSpec {
  id: string;
  name: string;
  planetTitle: string;
  route: string;
  shortDescription: string;
  orbitRadius: number;
  size: number;
  speed: number;
  initialAngle: number;
  colorPrimary: string;
  colorSecondary: string;
  ringColor?: string;
  hasMoon?: boolean;
  telemetryCode: string;
}

export const PLANET_NAV_ITEMS: PlanetNavSpec[] = [
  {
    id: 'about',
    name: 'About Me',
    planetTitle: 'LYRA // Identity Core',
    route: '/about',
    shortDescription: 'Vision, AI research philosophy, and engineering story.',
    orbitRadius: 3.1,
    size: 0.44,
    speed: 0.28,
    initialAngle: 0.4,
    colorPrimary: '#A78BFA',
    colorSecondary: '#4C1D95',
    ringColor: '#DDD6FE',
    telemetryCode: 'ORB-01',
  },
  {
    id: 'skills',
    name: 'Skills Galaxy',
    planetTitle: 'VORTEX // Tech Matrix',
    route: '/skills',
    shortDescription: 'AI, Agentic Systems, ML, Cybersecurity & Full-Stack capabilities.',
    orbitRadius: 4.35,
    size: 0.52,
    speed: 0.21,
    initialAngle: 1.55,
    colorPrimary: '#60A5FA',
    colorSecondary: '#1E3A8A',
    ringColor: '#93C5FD',
    hasMoon: true,
    telemetryCode: 'ORB-02',
  },
  {
    id: 'projects',
    name: 'Projects',
    planetTitle: 'AEGIS // Mission Control',
    route: '/projects',
    shortDescription: 'Production systems, AI security gateways, and engineering case studies.',
    orbitRadius: 5.7,
    size: 0.62,
    speed: 0.16,
    initialAngle: 2.85,
    colorPrimary: '#C084FC',
    colorSecondary: '#31105E',
    ringColor: '#F5D0FE',
    hasMoon: true,
    telemetryCode: 'ORB-03',
  },
  {
    id: 'achievements',
    name: 'Achievements',
    planetTitle: 'NOVA // Honors & Labs',
    route: '/achievements',
    shortDescription: 'Hackathon victories, internships, awards, and verified credentials.',
    orbitRadius: 7.0,
    size: 0.48,
    speed: 0.125,
    initialAngle: 4.05,
    colorPrimary: '#F472B6',
    colorSecondary: '#701A75',
    telemetryCode: 'ORB-04',
  },
  {
    id: 'education',
    name: 'Education',
    planetTitle: 'ATHENA // Academic Sanctuary',
    route: '/education',
    shortDescription: 'Computer Science honors degree, thesis defense, and technical workshops.',
    orbitRadius: 8.25,
    size: 0.46,
    speed: 0.095,
    initialAngle: 5.1,
    colorPrimary: '#34D399',
    colorSecondary: '#065F46',
    ringColor: '#A7F3D0',
    telemetryCode: 'ORB-05',
  },
  {
    id: 'contact',
    name: 'Contact',
    planetTitle: 'PULSAR // Subspace Uplink',
    route: '/contact',
    shortDescription: 'Open a direct communication channel, social uplinks, or resume transmission.',
    orbitRadius: 9.45,
    size: 0.42,
    speed: 0.075,
    initialAngle: 5.95,
    colorPrimary: '#38BDF8',
    colorSecondary: '#0C4A6E',
    telemetryCode: 'ORB-06',
  },
];
