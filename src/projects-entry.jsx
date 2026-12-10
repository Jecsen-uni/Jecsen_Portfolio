import { createRoot } from 'react-dom/client';
import AccordionGallery from './AccordionGallery';
import { createProjectDialog, setProjectArt } from './project-dialog';
import './projects.css';

const projects = [
  {
    label: 'PocketLog',
    theme: 'pocketlog',
    image: './assets/project-pocketlog.webp',
    alt: 'PocketLog mobile screens showing wallets, transactions, and spending analytics',
    role: 'Quality assurance · Team project',
    description: 'A personal finance app for tracking income and expenses, managing wallets, and reviewing spending through charts and transaction history.',
    contribution: 'I tested the app’s main flows and debugged issues that surfaced during testing.',
    tools: ['Flutter', 'Dart', 'Node.js', 'Express', 'MySQL'],
    repository: 'https://github.com/Jecsen-uni/PocketLog'
  },
  {
    label: 'HabitFlow',
    theme: 'habitflow',
    image: './assets/project-habitflow.webp',
    alt: 'HabitFlow presentation cover with the app logo and habit tracker title',
    role: 'Solo full-stack developer',
    description: 'A habit tracker with a NestJS REST API, PostgreSQL storage, and Flutter and browser clients.',
    contribution: 'I built the backend and both clients. The backend uses Clean Architecture and the Repository Pattern to keep habit logic separate from HTTP and storage.',
    tools: ['TypeScript', 'NestJS', 'PostgreSQL', 'Flutter', 'Zod', 'Jest'],
    repository: 'https://github.com/Jecsen-uni/HabitFlow'
  },
  {
    label: 'Tern_VPN_Firewall',
    theme: 'network',
    image: './assets/project-tern-vpn-firewall.webp',
    alt: 'Tern desktop app with side-by-side VPN profile and firewall panels',
    tools: ['WireGuard', 'Windows Defender Firewall', 'PowerShell', 'WPF'],
    description: 'A Windows desktop app that manages WireGuard VPN profiles and blocks outbound traffic for individual apps through Windows Defender Firewall.',
    repository: 'https://github.com/Jecsen-uni/Tern_VPN_Firewall'
  },
  {
    label: 'Linux_Dashboard',
    theme: 'monitoring',
    image: './assets/project-linux-dashboard.webp',
    alt: 'Grafana dashboard showing an unreachable checkout endpoint alongside host metrics',
    tools: ['Ubuntu', 'Prometheus', 'Grafana', 'Node Exporter', 'Blackbox Exporter'],
    description: 'A monitoring and alerting lab for two Ubuntu servers. Prometheus collects host metrics and checkout availability, and Grafana displays the results.',
    repository: 'https://github.com/Jecsen-uni/Linux_Dashboard'
  },
  {
    label: 'Omni_POS',
    theme: 'checkout',
    image: './assets/project-omni-pos.webp',
    alt: 'Omni POS sign-in screen with customer, employee, and owner demo options',
    tools: ['Node.js', 'PostgreSQL', 'Docker Compose', 'GitHub Actions'],
    description: 'A single-store point-of-sale app with separate workspaces for customers, employees, and owners. It handles checkout, records sales, and updates inventory when a sale is recorded.',
    repository: 'https://github.com/Jecsen-uni/Omni_POS'
  },
  {
    label: 'MinotaurRaid-Java',
    theme: 'minotaur-raid',
    image: './assets/project-minotaur-raid.webp',
    alt: 'MinotaurRaid code refactoring presentation cover',
    directoryOnly: true,
    role: 'Code reengineering · Team project',
    description: 'A refactoring project for a console-based, turn-based Java game. The team split a single battle manager into separate classes for battle state, display, and turn processing, and consolidated repeated input validation.',
    tools: ['Java', 'Object-oriented design'],
    repository: 'https://github.com/Jecsen-uni/MinotaurRaid-Java'
  },
  {
    label: 'bloodyrpg',
    theme: 'bloody-rpg',
    role: 'Project Manager · Team project',
    image: './assets/project-bloody-rpg.webp',
    alt: 'bloodyrpg gameplay in Northgate Village showing the market, forge, and dungeon entrances',
    directoryOnly: true,
    description: 'A Java Swing turn-based RPG. Players choose a Warrior, Archer, or Mage, explore Northgate Village, and prepare for dungeon battles by healing at the market or upgrading at the forge.',
    contribution: 'I led project planning and contributed to development alongside the team from kickoff to completion.',
    tools: ['Java 17', 'Swing', 'AWT'],
    repository: 'https://github.com/Jecsen-uni/bloodyrpg'
  }
];

const gallery = document.getElementById('highlighted-gallery');
const pageProjects = gallery ? projects.filter(project => !project.directoryOnly) : projects;
const openProject = createProjectDialog(pageProjects);
if (gallery) {
  const root = createRoot(gallery);
  const compact = window.matchMedia('(max-width: 620px)');
  const detail = document.getElementById('highlighted-project-detail');
  const title = detail.querySelector('h3');
  const description = detail.querySelector('.project-description');

  const showProject = project => {
    title.textContent = project.label;
    description.textContent = project.description;
  };

  const render = () => root.render(
    <AccordionGallery
      items={pageProjects}
      onActiveChange={showProject}
      onProjectOpen={openProject}
      defaultIndex={0}
      trigger="hover"
      orientation={compact.matches ? 'vertical' : 'horizontal'}
      height={compact.matches ? 220 : 300}
      expandRatio={compact.matches ? 0.5 : 0.55}
      accentColor="#a5d5cc"
      overlayColor="#101719"
      radius={8}
      tilt={compact.matches ? 0 : 4}
      className="project-gallery"
    />
  );
  compact.addEventListener('change', render);
  render();
} else {
  document.querySelectorAll('.project-list [data-open-project]').forEach(button => {
    const index = pageProjects.findIndex(project => project.theme === button.dataset.openProject);
    if (index === -1) return;

    const project = pageProjects[index];
    const card = button.closest('article');
    setProjectArt(card.querySelector('.project-art'), project);
    const link = document.createElement('a');
    link.className = 'button project-card-repo';
    link.href = project.repository;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', `View repo for ${project.label}`);
    link.textContent = 'View repo';
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    link.append(arrow);
    card.append(link);
    button.addEventListener('click', () => openProject(index, button));
  });
  try {
    if (localStorage.getItem('jecsen-theme') === 'light') {
      document.documentElement.dataset.theme = 'light';
      document.querySelector('meta[name="theme-color"]').content = '#f7f7f4';
    }
  } catch { /* The directory also works without storage. */ }
}
