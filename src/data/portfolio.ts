// All site content lives here. Edit this file and redeploy to update the portfolio.

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  github_url?: string;
  live_url?: string;
  image_url?: string;
  featured: boolean;
  category: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  start_date: string;
  end_date?: string;
  current: boolean;
  description: string;
  technologies: string[];
  achievements: string[];
}

export interface Contribution {
  repo: string;
  repo_url: string;
  summary: string;
  pull_requests: { title: string; url: string }[];
}

export const projects: Project[] = [
  {
    id: "super-tictactoe",
    title: "Super Tic-Tac-Toe",
    description:
      "Ultimate tic-tac-toe against a Monte Carlo tree search bot or a friend. A Go game server validates every move and pushes state over WebSockets, with reconnects, spectators, chat and rematches.",
    technologies: ["Go", "WebSockets", "MCTS", "React", "TypeScript"],
    github_url: "https://github.com/Orion777-cmd/Super-tictactoe",
    live_url: "https://super-tictactoe-nine.vercel.app",
    featured: true,
    category: "web",
  },
  {
    id: "ai-agent-dashboard",
    title: "AI Agent Dashboard",
    description:
      "Chat interface where Claude controls a remote desktop running in a Vercel Sandbox through computer use, with streamed responses and a live VNC view.",
    technologies: ["Next.js", "AI SDK", "Claude", "TypeScript", "Tailwind"],
    github_url: "https://github.com/Orion777-cmd/ai-agent-dashboard",
    live_url: "https://ai-agent-dashboard-lime.vercel.app",
    featured: true,
    category: "ai",
  },
  {
    id: "claude-code-rust",
    title: "Claude Code in Rust",
    description:
      "Minimal LLM coding agent with an agent loop and Read, Write, and Bash tools, talking to any OpenAI-compatible endpoint.",
    technologies: ["Rust", "Tokio", "async-openai", "clap"],
    github_url: "https://github.com/Orion777-cmd/codecrafters-claude-code-rust",
    featured: true,
    category: "ai",
  },
  {
    id: "foodlens",
    title: "FoodLens",
    description:
      "Ethiopian nutrition intelligence platform with a Rust API, PostgreSQL and Redis storage, and a Svelte frontend, orchestrated with Docker Compose.",
    technologies: ["Rust", "Axum", "PostgreSQL", "Redis", "Svelte", "Docker"],
    github_url: "https://github.com/Orion777-cmd/foodlens",
    featured: false,
    category: "web",
  },
  {
    id: "sarcasm-detector",
    title: "Sarcasm Detector",
    description:
      "BERT-based NLP model that detects sarcasm in tweets and news headlines, served through a small web dashboard.",
    technologies: ["Python", "PyTorch", "BERT", "NLP"],
    github_url: "https://github.com/Orion777-cmd/sarcasm_detector",
    featured: false,
    category: "ai",
  },
  {
    id: "shell-rust",
    title: "POSIX Shell in Rust",
    description:
      "A shell built from scratch: command parsing, a REPL, builtins like cd, pwd, and echo, and running external programs.",
    technologies: ["Rust"],
    github_url: "https://github.com/Orion777-cmd/codecrafters-shell-rust",
    featured: false,
    category: "systems",
  },
];

export const experiences: Experience[] = [
  {
    id: "rise-and-hustle",
    title: "Backend Developer",
    company: "Rise and Hustle iGaming Platform",
    location: "Remote",
    start_date: "2025-01-01",
    end_date: "2025-06-30",
    current: false,
    description:
      "Backend development for a multi-tenant iGaming platform, building Go services with a hexagonal architecture.",
    technologies: ["Go", "WebSockets", "Microservices", "PostgreSQL"],
    achievements: [
      "Designed and enhanced core Payment, Game (RGS), and User (PAM) microservices",
      "Implemented real-time notifications and WebSocket communication",
      "Integrated payment gateways and multi-tenant client handling",
      "Optimized system performance across services",
    ],
  },
  {
    id: "aladia",
    title: "Backend Developer",
    company: "Aladia (Italy-based EdTech platform)",
    location: "Remote",
    start_date: "2024-08-01",
    end_date: "2025-04-30",
    current: false,
    description:
      "Full-time backend development for an EdTech platform's course lifecycle and live learning features.",
    technologies: ["Node.js", "TypeScript", "WebSockets"],
    achievements: [
      "Built course creation, versioning, publishing, and purchase features",
      "Integrated course-linked real-time chat with WebSockets",
      "Delivered live course sessions scheduled around each user's calendar",
    ],
  },
  {
    id: "explrar",
    title: "Full Stack Developer",
    company: "Explrar (via Upwork)",
    location: "Remote",
    start_date: "2024-06-01",
    end_date: "2024-08-31",
    current: false,
    description:
      "Built the frontend and backend of a tour and hotel booking application.",
    technologies: ["Next.js", "Express", "TypeScript"],
    achievements: [
      "Delivered a user-friendly booking interface in Next.js",
      "Built a scalable Express.js backend",
    ],
  },
  {
    id: "dynamictech",
    title: "Full Stack Developer",
    company: "DynamicTech",
    location: "Addis Ababa, Ethiopia",
    start_date: "2023-07-01",
    end_date: "2023-10-31",
    current: false,
    description:
      "Worked in a team of three building an online gaming platform with interactive games like Bingo.",
    technologies: ["React", "Redux", "Express"],
    achievements: [
      "Developed animated, engaging games that improved player retention",
    ],
  },
];

export const contributions: Contribution[] = [
  {
    repo: "oras-project/oras",
    repo_url: "https://github.com/oras-project/oras",
    summary:
      "CNCF OCI registry client. 11 merged PRs adding backup/restore and referrer features.",
    pull_requests: [
      {
        title: "feat(backup): accept multiple repositories in one backup",
        url: "https://github.com/oras-project/oras/pull/2428",
      },
      {
        title: "feat(restore)!: restore multi-repository backups to <registry>[/<namespace>]",
        url: "https://github.com/oras-project/oras/pull/2376",
      },
      {
        title: "feat(backup): add --dry-run",
        url: "https://github.com/oras-project/oras/pull/2689",
      },
      {
        title: "perf(backup): fetch manifests concurrently in a dry run",
        url: "https://github.com/oras-project/oras/pull/2700",
      },
      {
        title: "feat(restore): select artifacts to restore with --include patterns",
        url: "https://github.com/oras-project/oras/pull/2405",
      },
      {
        title: "feat(restore): map repositories to targets with a --rules file",
        url: "https://github.com/oras-project/oras/pull/2680",
      },
      {
        title: "feat(cp,discover): copy only the referrers with --referrers-only",
        url: "https://github.com/oras-project/oras/pull/2588",
      },
      {
        title: "feat(cp): support --artifact-type with --referrers-only",
        url: "https://github.com/oras-project/oras/pull/2608",
      },
    ],
  },
  {
    repo: "CycloneDX/cyclonedx-python-lib",
    repo_url: "https://github.com/CycloneDX/cyclonedx-python-lib",
    summary: "OWASP CycloneDX SBOM library for Python.",
    pull_requests: [
      {
        title: "fix: OrganizationalEntity equality, hash and sorting consider address",
        url: "https://github.com/CycloneDX/cyclonedx-python-lib/pull/1079",
      },
    ],
  },
];
