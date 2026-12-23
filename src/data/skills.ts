export interface SkillGroup {
  id: string;
  title: string;
  kicker: string;
  icon: 'code' | 'terminal' | 'shield' | 'brain' | 'wrench' | 'layers' | 'database';
  items: string[];
  evidence: string;
}

// Organized strictly from technologies present in public repositories (no arbitrary % scores).
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    kicker: '01 // Core',
    icon: 'code',
    items: ['Python', 'TypeScript', 'JavaScript', 'Go', 'Kotlin', 'Bash / POSIX Shell', 'SQL', 'Verilog / SystemVerilog'],
    evidence: 'Samanvaya, EDA-Agent, Void, MailRadar, LinkVault, Magicloder, FlashCore, LinuxScripts',
  },
  {
    id: 'systems',
    title: 'Linux & Systems',
    kicker: '02 // Internals',
    icon: 'terminal',
    items: ['Linux Administration', 'systemd User Units', 'Termux / Android', 'USB OTG & SCSI BOT', 'MBR / GPT / FAT32', 'ISO 9660 & Joliet', 'Rclone & MergerFS'],
    evidence: 'FlashCore, ETS, LinuxScripts, Void',
  },
  {
    id: 'security',
    title: 'Cybersecurity & AppSec',
    kicker: '03 // Defense',
    icon: 'shield',
    items: ['SSRF Filtering', 'Path Traversal Guards', 'XXE-Safe XML (defusedxml)', 'Input Sanitization', 'Client-Side AES-256-GCM', 'Dependency Auditing', 'GitHub Dependabot & CodeQL'],
    evidence: 'MailRadar, Magicloder, Void, Samanvaya, ETS',
  },
  {
    id: 'ai-ml',
    title: 'AI, Vision & RL',
    kicker: '04 // Models',
    icon: 'brain',
    items: ['PyTorch', 'Kornia (LoFTR)', 'OpenCV', 'scikit-image', 'NumPy & SciPy', 'Reinforcement Learning (PPO)', 'Local Small GGUF Models'],
    evidence: 'Samanvaya, Project_Hub, Void, StellarResearch/ARL',
  },
  {
    id: 'web-tooling',
    title: 'Web, APIs & Developer Tooling',
    kicker: '05 // Interfaces',
    icon: 'wrench',
    items: ['Astro', 'Next.js', 'React', 'Tailwind CSS', 'Vite', 'FastAPI & WebSockets', 'Typer & Rich', 'Tauri v2'],
    evidence: 'LinkVault, Portfolio, EDA-Agent, MailRadar, Magicloder, ghradar',
  },
  {
    id: 'infra-testing',
    title: 'Automation, Containers & QA',
    kicker: '06 // Delivery',
    icon: 'layers',
    items: ['Git & GitHub Actions', 'Docker & Compose', 'GitHub Pages', 'pytest', 'Vitest', 'Playwright', 'JUnit & Robolectric', 'cocotb / Verilator / Yosys'],
    evidence: 'CI workflows & test suites across repositories',
  },
  {
    id: 'data',
    title: 'Databases & Formats',
    kicker: '07 // Storage',
    icon: 'database',
    items: ['SQLite (WAL)', 'PostgreSQL', 'Redis', 'SQLAlchemy & Alembic', 'GeoTIFF / Rasterio', 'PDS4 XML Labels', 'OpenAPI 3.0'],
    evidence: 'MailRadar, Magicloder, Void, Samanvaya',
  },
];
