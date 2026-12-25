export interface CaseStudy {
  slug: 'arl' | 'flashcore' | 'void' | 'ets' | 'linkvault' | 'samanvaya';
  name: string;
  tagline: string;
  maturity: 'Prototype' | 'Research Simulation' | 'Implemented — Hardware Validation Pending' | 'Active WIP' | 'Active Static Build';
  maturityNote: string;
  category: string;
  repoUrl: string;
  demoUrl?: string;
  docsUrl?: string;
  license: string;
  created: string;
  image?: string;
  overview: string;
  problemStatement: string;
  architectureFlow: string[];
  architectureSummary: string;
  technologies: string[];
  engineeringDecisions: Array<{ title: string; rationale: string }>;
  implementationDetails: string[];
  challenges: Array<{ challenge: string; solution: string }>;
  verifiedResults: string[];
  limitations: string[];
  futureImprovements: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'flashcore',
    name: 'FlashCore',
    tagline: 'Non-root bootable USB creator for Android via USB OTG and raw SCSI Bulk-Only Transport.',
    maturity: 'Implemented — Hardware Validation Pending',
    maturityNote: 'Core subsystems and 190 automated tests are implemented in software; physical USB OTG drives and diverse PC UEFI motherboards have not yet been validated.',
    category: 'Systems & Linux',
    repoUrl: 'https://github.com/ashishsinghbora/Flashcore',
    docsUrl: 'https://github.com/ashishsinghbora/Flashcore/blob/main/ARCHITECTURE.md',
    license: 'GPL-3.0',
    created: '2026-08-30',
    image: '/images/projects/flashcore.webp',
    overview:
      'FlashCore turns an unrooted Android device (API 26+) into a portable PC rescue tool by speaking raw SCSI Bulk-Only Transport directly to USB flash drives over USB OTG. It supports Linux Hybrid (raw dd), Windows UEFI (with WIM splitting), and Ventoy dual-partition layouts.',
    problemStatement:
      'Creating bootable USB installers usually requires a second PC with Rufus, Etcher, or dd, or rooting an Android phone for raw block-device access. FlashCore targets non-root Android phones using the public USB Host API.',
    architectureFlow: [
      'Jetpack Compose UI & ViewModel (ui/)',
      'FlashForegroundService & Wake Lock (service/)',
      'Flash Engine FSM & Safety Validator (flasher/)',
      'Strategies: LinuxRawDd · WindowsUefi · Ventoy',
      'ISO9660/Joliet · FAT32 Writer · MBR/GPT Engine',
      'BlockDevice Interface (USB Driver or Test Doubles)',
    ],
    architectureSummary:
      'Enforces a strict downward dependency boundary: Compose UI never touches USB hardware directly. Every flashing strategy writes solely through the BlockDevice interface, making full pipeline fault-injection testable on the JVM.',
    technologies: ['Kotlin 2.2+', 'JDK 21', 'Android USB Host API', 'Jetpack Compose', 'SCSI BOT', 'MBR/GPT', 'FAT32', 'ISO9660 / Joliet', 'JUnit', 'Robolectric'],
    engineeringDecisions: [
      {
        title: 'BlockDevice abstraction for hardware isolation',
        rationale: 'Allowed running 189 JVM/Robolectric unit tests using in-memory sparse, file-backed, and fault-injecting block devices without risking physical drives.',
      },
      {
        title: 'Explicit separation of software tests vs. hardware validation',
        rationale: 'Automated scripts (`audit_claims.py`) prevent README or release claims from overstating unverified physical drive compatibility.',
      },
      {
        title: 'SPSC DirectRingBuffer for streaming',
        rationale: 'Reduces GC churn during multi-GB ISO copies, while candidly acknowledging Android’s USB API still requires a heap staging copy.',
      },
    ],
    implementationDetails: [
      'Custom SCSI CDB builder and CBW/CSW Bulk-Only Transport framing (`scsi/` & `usb/`).',
      'Minimal FAT32 filesystem writer (`fat32/`), validating read/write/flush return statuses across cluster allocation, directory entries, and FAT tables (PR #44).',
      'ISO 9660 Level 1/2/3 & Joliet reader plus El Torito parser (`iso/`).',
      'Target read-back verifier and rolling checksum engine (`flasher/verification/`, `dsa/`).',
    ],
    challenges: [
      {
        challenge: 'Silent partial writes or metadata flush failures could corrupt FAT32/GPT layouts.',
        solution: 'PR #44 added return-value validation across `Fat32Table`, `Fat32ClusterAllocator`, `Fat32Directory`, `Fat32FileWriter`, `WindowsUefiStrategy`, and `VentoyInstaller`, backed by 3 fault-injection unit tests.',
      },
      {
        challenge: 'Broken Android CI setup-android action packages step.',
        solution: 'Fixed `ci.yml` to pin `packages: platform-tools` and aligned `audit_claims.py` counts after adding the new tests.',
      },
    ],
    verifiedResults: [
      '190 automated test methods (189 JVM/Robolectric unit tests + 1 Android instrumentation test).',
      'Android Lint, Debug/Release APK assembly, CodeQL, and `audit_claims.py` pass in GitHub Actions CI.',
      'No formal GitHub release tags published yet.',
    ],
    limitations: [
      'Physical USB drive controller quirks, OTG disconnects, thermal throttling, and real motherboard UEFI/Secure Boot compatibility remain unvalidated.',
      'Android USB Host API still requires a heap `ByteArray` staging copy.',
      'ISO engine lacks Rock Ridge POSIX permissions and pure UDF 2.60; >2 TiB SCSI commands untested on hardware.',
    ],
    futureImprovements: [
      'Run systematic hardware validation matrix across multiple OTG cables, flash controllers, and UEFI/BIOS motherboards.',
      'Add FAT32 fsck/repair diagnostics and caller short-transfer timeout hardening.',
      'Publish first signed GitHub release APK once physical validation passes.',
    ],
  },
  {
    slug: 'samanvaya',
    name: 'Samanvaya',
    tagline: 'Multi-modal lunar optical image registration framework (ISRO SIH PS 26166).',
    maturity: 'Research Simulation',
    maturityNote: 'Mission-product ingestion and registration pipelines run on synthetic DEM ray-traced benchmarks and metadata fixtures. Real overlapping Chandrayaan-2 / LRO / SELENE orbital pair validation is pending.',
    category: 'AI & ML',
    repoUrl: 'https://github.com/ashishsinghbora/Samanvaya',
    demoUrl: 'https://ashishsinghbora.github.io/Samanvaya/',
    license: 'MIT',
    created: '2026-09-03',
    image: '/images/projects/samanvaya.webp',
    overview:
      'Samanvaya (समान्वय) is a planetary image correspondence and registration research framework built for Smart India Hackathon Problem Statement 26166, targeting Chandrayaan-2 optical payloads (OHRC, TMC-2, cataloged IIRS) alongside NASA LRO NAC and JAXA SELENE TC imagery.',
    problemStatement:
      'Lunar orbital passes exhibit extreme solar illumination shifts and 180° shadow inversions alongside steep ground-sample-distance disparities (0.25 m/px OHRC vs. 5.0 m/px TMC-2), breaking naive intensity-based feature matchers.',
    architectureFlow: [
      'GeoTIFF / PDS4 XML Ingestion (`defusedxml` + Path Guards)',
      'Windowed Tiling (`PlanetaryTileProcessor` + cKDTree Seam Merge)',
      'Minnaert & Lommel-Seeliger Photometric Normalization',
      '2D Log-Gabor Phase Congruency + Fourier-Mellin Coarse Align',
      'Matcher Selector (LoFTR / RIFT / SIFT / Phase Correlation)',
      '8×8 Grid ANMS → USAC-MAGSAC++ → 2D Taylor Sub-Pixel Refine',
      'Exports: USGS ISIS3 Control Network (.net / CSV) & PDF Report',
    ],
    architectureSummary:
      'Separates safe planetary I/O, photogrammetric preprocessing, hybrid deep/classical matching, and reproducible mission-report export behind the unified `samanvaya` CLI and Streamlit workbench.',
    technologies: ['Python 3.10+', 'PyTorch', 'Kornia (LoFTR)', 'OpenCV', 'scikit-image', 'Rasterio', 'SciPy', 'defusedxml', 'Streamlit', 'ReportLab', 'Docker'],
    engineeringDecisions: [
      {
        title: 'Phase congruency alongside deep matching',
        rationale: 'Contrast-invariant structural edges remain stable under flipped shadows where pixel gradients reverse sign.',
      },
      {
        title: 'Classical fallbacks (RIFT/SIFT/Phase Correlation)',
        rationale: 'Ensures pipeline usability on CPU-only or constrained environments when LoFTR weights or GPUs are unavailable.',
      },
      {
        title: 'XXE-safe PDS4 parsing via defusedxml',
        rationale: 'Prevents entity-expansion or external-entity vulnerabilities when ingesting untrusted planetary XML labels.',
      },
    ],
    implementationDetails: [
      'Out-of-core windowed GeoTIFF tiling keeps peak memory bounded during large planetary scene registration.',
      'Analytical 2D parabolic Taylor-series Hessian refinement produces sub-pixel correspondence coordinates.',
      'Exports USGS ISIS3 `jigsaw`-compatible control networks plus ReportLab mission PDFs.',
    ],
    challenges: [
      {
        challenge: 'Silent validation failures inside CLI runs made automated benchmarking ambiguous.',
        solution: 'Opened PR #53 introducing explicit `validation_status`, `validation_error`, exit code `2`, and `--allow-validation-failure`.',
      },
      {
        challenge: 'Broad PyTorch/Kornia version bounds broke CI collection (`torch.jit.script` removed on newer PyTorch).',
        solution: 'Tracked openly in issue #48 and documented prominently so CI limitations stay transparent.',
      },
    ],
    verifiedResults: [
      'Synthetic DEM ray-traced benchmarks achieved 0.1903–0.3706 px sub-pixel RMSE (< 0.400 px synthetic target).',
      'Synthetic inlier consensus ratio: 52.4%–85.7%; Spatial Shannon Entropy: 0.8766–0.9661.',
      'Peak RAM during instrumented tiled synthetic run: 885.7 MB (<= 4096 MB target).',
    ],
    limitations: [
      'All accuracy numbers above are synthetic-only — real overlapping Chandrayaan-2 / LRO / SELENE ground-truth validation is pending.',
      'Full multi-band IIRS hyperspectral cube registration is not yet implemented in the 2D runner.',
      'CI test job currently hits upstream PyTorch/Kornia incompatibility (#48).',
    ],
    futureImprovements: [
      'Pin compatible PyTorch/Kornia dependencies to restore green CI (#48).',
      'Acquire overlapping real orbital pairs for independent ground-truth RMSE evaluation.',
      'Add explicit DTM parallax correction for steep crater relief.',
    ],
  },
  {
    slug: 'arl',
    name: 'ARL (AdaptiveRL)',
    tagline: 'Educational 3-DOF & 6-DOF reinforcement learning simulation platform for 3D drone navigation.',
    maturity: 'Research Simulation',
    maturityNote: 'Strictly an educational simulation under StellarResearch — NOT a real drone autopilot, PX4/ArduPilot controller, or hardware-calibrated flight stack.',
    category: 'AI & ML',
    repoUrl: 'https://github.com/StellarResearch/ARL',
    demoUrl: 'https://stellarresearch.github.io/ARL/',
    docsUrl: 'https://medium.com/@ashishsinghbora/arl-building-an-adaptive-reinforcement-learning-agent-for-3d-drone-navigation-5dc79272daec',
    license: 'MIT',
    created: '2026-09-16',
    overview:
      'AdaptiveRL (hosted under StellarResearch) is an educational reinforcement-learning platform comparing PPO and SAC agents navigating simulated 3D obstacle courses using both a fast 3-DOF kinematic point mass and a rigid-body 6-DOF quadrotor model.',
    problemStatement:
      'Many beginner RL demos stop at toy 2D grids without sensor noise, rigid-body attitude dynamics, or reproducible experiment tracking. ARL provides transparent simulation environments paired with reproducible manifests and interactive trajectory playback.',
    architectureFlow: [
      'YAML Experiment Configs (PPO / SAC / Drone6DOF)',
      'Simulation Envs: 3-DOF Point Mass (29D obs) · 6-DOF Rigid Body (36D obs)',
      'RK4 Quaternion Integration & Configurable LiDAR Noise/Dropout',
      'Stable-Baselines3 Training & Evaluation Harness',
      'Experiment Manifests & Distribution-Shift Benchmarks',
      'Interactive Streamlit 3D Flight Deck (app.py)',
    ],
    architectureSummary:
      'Decouples environment physics from RL algorithm configuration so Random, PPO, SAC, and classical planners can be compared under shared seed schedules and artifact manifests.',
    technologies: ['Python', 'Gymnasium', 'Stable-Baselines3', 'PPO & SAC', 'NumPy', 'SciPy', 'Streamlit', 'YAML'],
    engineeringDecisions: [
      {
        title: 'Dual 3-DOF and 6-DOF environments',
        rationale: '3-DOF enables rapid prototyping (3 accel actions, 29D obs); 6-DOF adds quaternion attitude, 4 motor thrusts, gyroscopic terms, and RK4 integration (36D obs).',
      },
      {
        title: 'Reproducible manifests & noise models',
        rationale: 'PR #268 added LiDAR noise/dropout realism and PR #269 captured environment/software metadata for repeatable comparisons.',
      },
    ],
    implementationDetails: [
      '79 merged pull requests and 60 tracked issues covering simulation physics, sensor realism, reproducibility, and benchmarking.',
      'Continuous swept collision checking in `Drone6DOFEnv` prevents high-speed tunneling through obstacles.',
      'Interactive Streamlit trajectory scrubber visualizes fuselage, 4 X-config arms, rotor hubs, heading nosecone, LiDAR rays, and Euler telemetry.',
    ],
    challenges: [
      {
        challenge: 'Keeping simulation dynamics physically sensible without claiming real-world flight accuracy.',
        solution: 'Added explicit disclaimers in docs and isolated educational simulation validation tests from physical autopilot claims.',
      },
    ],
    verifiedResults: [
      '79 merged PRs across StellarResearch/ARL covering 6-DOF dynamics (#267), LiDAR realism (#268), experiment manifests (#269), and distribution-shift benchmarks (#270).',
      'Documented publicly in a November 2026 Medium technical article.',
    ],
    limitations: [
      'Not calibrated against real quadrotor hardware telemetry, wind gusts, or physical flight controllers.',
      'No formal GitHub release tags published yet.',
    ],
    futureImprovements: [
      'Complete preregistered multi-seed comparison artifacts and freeze result bundles.',
      'Expand domain-randomization vs. fixed-environment robustness analysis.',
    ],
  },
  {
    slug: 'void',
    name: 'Void',
    tagline: 'Lightweight Python edge agent daemon for Android (Termux) and Linux.',
    maturity: 'Active WIP',
    maturityNote: 'Core modules and 25 pytest files are implemented; security hardening issues #3–#9 remain open and no LICENSE file is committed at repo root yet.',
    category: 'Systems & Linux',
    repoUrl: 'https://github.com/ashishsinghbora/Void',
    demoUrl: 'https://ashishsinghbora.github.io/Void/',
    license: 'Not yet committed',
    created: '2026-09-04',
    image: '/images/projects/void.webp',
    overview:
      'Void is a lightweight Python daemon for running local automation, Termux:API hardware hooks, cloud-vault syncing, and optional compact local models (<2 GB cap) on Android (Termux) or Linux without heavy web stacks.',
    problemStatement:
      'Heavy agent frameworks exhaust RAM and battery on older Android phones and SBCs. Void targets a slim dual-interface footprint: a mobile-adaptive terminal UI and an authenticated 6-hub Telegram control plane.',
    architectureFlow: [
      'Control Planes: Mobile TUI (`termux_void.py`) · Telegram 6-Hub Bot & Mini App',
      'Security Middleware (auth, rate_limit, InputSanitizer)',
      'ReAct Agent & Router (`core/agent_engine.py`, `agents/`)',
      'SecureCommandExecutor (`shell=False`, arg-vector validation)',
      'Tools & Modules (Termux:API, brain_sync, scraper_vault, vision/voice)',
      'SQLite WAL (`storage/sqlite_db.py`) & `~/.void/` local state',
    ],
    architectureSummary:
      'Routes both local TUI and remote Telegram actions through a single security middleware and `SecureCommandExecutor`, keeping desktop development testable via hardware fallback simulators.',
    technologies: ['Python 3.10+', 'Termux:API', 'pyTelegramBotAPI', 'SQLite WAL', 'cryptography (optional)', 'pytest'],
    engineeringDecisions: [
      {
        title: 'Strict arg-vector execution (`shell=False`)',
        rationale: 'Eliminates shell-injection exposure when forwarding structured commands from Telegram handlers.',
      },
      {
        title: 'SQLite WAL + local filesystem vault',
        rationale: 'Delivers crash-resilient local persistence without running PostgreSQL or background database servers on Termux.',
      },
      {
        title: 'Desktop fallback simulator',
        rationale: 'Allows developing and unit-testing Termux:API tools on standard Linux desktops.',
      },
    ],
    implementationDetails: [
      '6-hub inline Telegram menu (`telegram/handlers/`) plus optional Mini App HTTP server.',
      'Dynamic extensions manager (`extensions/manager.py`) and background daemon runner (`daemons/`).',
      '25 test modules covering core runtime, security sanitizer, and command handlers.',
    ],
    challenges: [
      {
        challenge: 'Legacy `shell=True` usage in `telegram/handlers/shell_handlers.py` created command-injection risk.',
        solution: 'PR #15 replaced `shell=True` with `shlex.split`, `InputSanitizer.validate_arg_vector`, code-fence escaping, and added missing `import time` (8/8 security tests passed).',
      },
    ],
    verifiedResults: [
      'PR #15 merged; `tests/test_security.py` passes 8/8.',
      'RAM ceiling configured at <= 2048 MB for optional local model execution.',
    ],
    limitations: [
      'Open hardening issues (#3–#9) remain tracked before production-grade claims are appropriate.',
      'Root `LICENSE` file is missing and needs explicit confirmation/commit.',
    ],
    futureImprovements: [
      'Close open security hardening issues #3–#9.',
      'Commit explicit root `LICENSE` matching intended Apache 2.0 terms.',
      'Benchmark memory consumption on real Termux hardware under sustained daemon load.',
    ],
  },
  {
    slug: 'ets',
    name: 'ETS — Encrypted Tiered Storage',
    tagline: 'Rootless, client-side AES-256-GCM encrypted tiered storage pipeline for Linux & SBCs.',
    maturity: 'Active Static Build',
    maturityNote: 'Modular Bash/systemd pipeline targeting Raspberry Pi, Rockchip SBCs, and mini PCs; no formal release tags published yet.',
    category: 'Systems & Linux',
    repoUrl: 'https://github.com/ashishsinghbora/ETS',
    license: 'MIT (badge) — root file pending verification',
    created: '2026-09-07',
    image: '/images/projects/ets.webp',
    overview:
      'ETS combines fast local NVMe/SSD write caching with zero-knowledge client-side encrypted cloud remotes (`rclone crypt`) behind a single unified `~/mnt/cloud-tiered` MergerFS mount—running 100% rootless under `systemctl --user`.',
    problemStatement:
      'Single-board computers have tiny local storage, while direct cloud FUSE mounts suffer high write latency and expose unencrypted metadata. ETS gives local write speeds with encrypted background tiering.',
    architectureFlow: [
      'Local NVMe/SSD Fast Write Cache',
      'MergerFS Unified Mount (`~/mnt/cloud-tiered`)',
      'Hybrid Eviction Engine (Time Age + Panic LRU + `.immediate_sync`)',
      'Client-Side AES-256 Encryption (`rclone crypt`)',
      'Multi-Cloud Cold Tier (Drive / OneDrive / S3 / B2 via `rclone union`)',
      'Mount Watchdog · `ets-monitor` TUI · Telegram/Webhook Alerts',
    ],
    architectureSummary:
      'Zero root daemons, zero Docker, and zero background databases. User-level systemd units orchestrate eviction, hung-mount recovery, quota metrics, and rate-limited alerts.',
    technologies: ['Bash', 'Linux', 'systemd --user', 'Rclone Crypt', 'MergerFS', 'AES-256-GCM', 'Telegram / Webhooks'],
    engineeringDecisions: [
      {
        title: '100% rootless systemd user units',
        rationale: 'Minimizes privilege surface and simplifies deployment on Raspberry Pi and shared Linux hosts.',
      },
      {
        title: 'Dual eviction policy (routine + panic LRU)',
        rationale: 'Time-based offload (`SYNC_MIN_AGE`, default 15m) handles normal bursts while capacity-triggered LRU eviction (`PANIC_THRESHOLD`, default 80%) prevents disk-full lockups.',
      },
      {
        title: 'Timed I/O probe mount watchdog',
        rationale: 'Detects and automatically recovers hung FUSE cloud mounts without manual restarts.',
      },
    ],
    implementationDetails: [
      'Interactive setup wizard plus one-command automated installer.',
      'Live terminal dashboard (`ets-monitor`) showing gauges, service health, and activity logs.',
      'Zero-dependency Telegram/webhook alerting with rate limiting (>5/min) and 60s debounce cooldown.',
      'Optional Smart Filer organizes documents by date and photos by EXIF tags.',
    ],
    challenges: [
      {
        challenge: 'Cloud FUSE mounts can stall silently, blocking desktop or cron access.',
        solution: 'Added a watchdog daemon running timed I/O probes to detect hangs and cleanly recover mounts.',
      },
    ],
    verifiedResults: [
      'Configured with GitHub Actions CI (`ci.yml`) and an automated 10-step verification suite documented in the repo.',
      'Pure shell + systemd footprint avoids Docker/DB overhead on low-RAM SBCs.',
    ],
    limitations: [
      'No formal GitHub release tags published yet.',
      'Relies on host FUSE support, `rclone`, and `mergerfs` availability.',
    ],
    futureImprovements: [
      'Publish versioned release tags and verify LICENSE file presence at root.',
      'Add reproducible SBC power-loss recovery tests across ext4/btrfs caches.',
    ],
  },
  {
    slug: 'linkvault',
    name: 'LinkVault',
    tagline: 'Privacy-first static identity & link deck with a local-only 11-tab Vite Studio.',
    maturity: 'Active Static Build',
    maturityNote: 'Implemented, tested, deployed on GitHub Pages, and hardened against Vite/Vitest advisories.',
    category: 'Web & UI',
    repoUrl: 'https://github.com/ashishsinghbora/LinkVault',
    demoUrl: 'https://ashishsinghbora.github.io/LinkVault/',
    docsUrl: 'https://github.com/ashishsinghbora/LinkVault/blob/main/docs/ARCHITECTURE.md',
    license: 'MIT',
    created: '2026-11-04',
    image: '/images/projects/linkvault.webp',
    overview:
      'LinkVault replaces hosted, tracking-heavy link-in-bio platforms with a pure static React + TypeScript site driven by one Zod-validated JSON file (`src/data/profile.json`) and paired with a local-only visual Studio editor.',
    problemStatement:
      'Most personal identity pages lock editing behind hosted databases, third-party beacons, or paid tiers. LinkVault keeps production zero-backend while still offering a comfortable GUI editor locally.',
    architectureFlow: [
      'Local Dev (`127.0.0.1:5173`): 11-tab Studio UI (`studio.html`)',
      'Vite Studio Middleware Plugin (`command === "serve"` only)',
      'Zod Schema Validation (`src/lib/schema.ts`) → Atomic Write',
      '`src/data/profile.json` + Offline GitHub Snapshot',
      '`vite build` (compiles `index.html` ONLY — Studio excluded)',
      'Pure Static `dist/` → GitHub Pages (Zero Trackers)',
    ],
    architectureSummary:
      'Enforces a hard build-time security boundary: `vite.config.ts` sets `rollupOptions.input` exclusively to `index.html` and registers disk-write middleware only when serving on `127.0.0.1`.',
    technologies: ['TypeScript 5.7', 'React 18', 'Vite 6.4.6', 'Tailwind CSS', 'Zod', 'Three.js', 'Vitest 4', 'Playwright', 'GitHub Pages'],
    engineeringDecisions: [
      {
        title: 'Build-time exclusion of Studio & write handlers',
        rationale: 'Guarantees zero admin UI, write routes, or dev middleware ever ship inside `dist/`.',
      },
      {
        title: 'Single Zod schema shared by Studio and CLI validator',
        rationale: 'Catches malformed profile edits before commit or deployment.',
      },
      {
        title: 'Accessible optional 3D scene',
        rationale: 'Ships `useReducedMotion`, `useSceneVisibility`, `useSceneQuality`, and `SceneFallback` so low-power or motion-sensitive users never stall.',
      },
    ],
    implementationDetails: [
      '11-tab visual Studio (Overview, Identity, Socials, Collections, Projects, Credentials, Media, Appearance, SEO, Export, Raw JSON) with live device preview and atomic backups.',
      'Public deck includes command palette search, QR sharing modal, theme switching, and offline GitHub activity snapshot.',
    ],
    challenges: [
      {
        challenge: 'Critical Vite dev-server RCE (`GHSA-p4f5-76q4-ffq7`) and Vitest/tinypool alerts.',
        solution: 'Merged PR #1 (Vite `6.4.5` → `^6.4.6`) and PR #2 (Vitest `^3.0.5` → `^4.1.12`); CI `verify` passed with 0 critical alerts remaining.',
      },
    ],
    verifiedResults: [
      'Live GitHub Pages deployment (`checks.yml` + `deploy.yml`).',
      '0 critical Dependabot vulnerabilities remaining after PR #1 & PR #2.',
      'Automated Zod validation, typecheck, Vitest unit tests, and Playwright E2E suite.',
    ],
    limitations: [
      'Static-only editing means updates happen locally and are committed via Git (no multi-user CMS).',
      'Optional Three.js bundle increases weight when enabled on the public deck.',
    ],
    futureImprovements: [
      'Add automated visual regression screenshots inside CI.',
      'Support direct LinkedIn article URL verification schema fields.',
    ],
  },
];

export const caseStudySlugs = new Set<string>(caseStudies.map((c) => c.slug));
