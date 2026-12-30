export type MaturityStatus =
  | 'stable'
  | 'rc'
  | 'in-development'
  | 'architecture'
  | 'planned'

export interface MaturityMeta {
  label: string
  shortLabel: string
  tone: 'ok' | 'warn' | 'dev' | 'risk'
  description: string
}

export const MATURITY_META: Record<MaturityStatus, MaturityMeta> = {
  stable: {
    label: 'Stable release',
    shortLabel: 'Stable',
    tone: 'ok',
    description: 'Published release verified through GitLab Releases.',
  },
  rc: {
    label: 'Release candidate',
    shortLabel: 'RC / Testing',
    tone: 'warn',
    description: 'Testing build undergoing validation. Not yet declared final stable.',
  },
  'in-development': {
    label: 'In active development',
    shortLabel: 'Active dev',
    tone: 'dev',
    description: 'Source repository under active engineering; official release pending.',
  },
  architecture: {
    label: 'Architecture & specification',
    shortLabel: 'Spec phase',
    tone: 'dev',
    description: 'Research and architecture specifications completed ahead of implementation.',
  },
  planned: {
    label: 'Planned',
    shortLabel: 'Planned',
    tone: 'dev',
    description: 'Scoped in the organization catalog with implementation planned.',
  },
}

export interface EditionSpec {
  slug: 'eclipse' | 'decentralize'
  name: string
  tagline: string
  summary: string
  desktop: string
  architecture: string
  bootloader: string
  initramfs: string
  installer: string
  status: MaturityStatus
  statusNote: string
  repoPath: string
  repoUrl: string
  docsUrl: string
  portalUrl?: string
  versionLabel?: string
  audience: string[]
  pillars: Array<{ title: string; description: string }>
  capabilities: Array<{ label: string; detail: string; status: MaturityStatus }>
  relatedRepos: string[]
  installationNotes: string[]
}

export const EDITIONS: EditionSpec[] = [
  {
    slug: 'eclipse',
    name: 'Snigdha OS Eclipse',
    tagline: 'Primary general-purpose Arch Linux desktop.',
    summary:
      'Built on Arch Linux x86_64 with the Liquid Glass KDE Plasma 6 Wayland experience, UEFI-only GRUB, Dracut on installed targets, and a single-SquashFS Archiso build deployed via Calamares.',
    desktop: 'KDE Plasma 6.8.4 (Wayland, KWin)',
    architecture: 'x86_64',
    bootloader: 'UEFI-only GRUB',
    initramfs: 'mkinitcpio (live ISO) / Dracut (installed targets)',
    installer: 'Calamares 3.4.3 (Btrfs, ext4, LUKS2)',
    status: 'in-development',
    statusNote:
      'No official stable ISO is published yet. The 2026.12.30 live build reports experimental maturity with unresolved release gates (UQ-01, UQ-03, UQ-04) and privileged installation disabled; release-tag builds fail closed until snigdhaos-keyring is published in [snigdhaos-core].',
    repoPath: 'SnigdhaOS/distributions/eclipse/iso',
    repoUrl: 'https://gitlab.com/SnigdhaOS/distributions/eclipse/iso',
    docsUrl: 'https://gitlab.com/SnigdhaOS/docs/developer/standards',
    audience: [
      'Everyday Linux desktop users seeking a polished Plasma 6 experience',
      'Developers who want Arch Linux currency with thoughtful defaults',
      'Users migrating from Windows or macOS who value layout flexibility',
    ],
    pillars: [
      {
        title: 'Single-SquashFS Archiso model',
        description:
          'Packs the live root into /snigdha/x86_64/airootfs.sfs, unpacked directly onto the target disk and verified post-install by snigdhaosverify@final.',
      },
      {
        title: 'Liquid Glass Plasma 6 desktop',
        description:
          'Pairs the native C++ KDecoration3 window plugin, 7 custom QML plasmoids, and Órbita Libre 4.5 icons across Dark Obsidian and Light Pearl presets.',
      },
      {
        title: 'Deterministic package manifests',
        description:
          'Live package lists are synchronized from SnigdhaOS/packages/profiles (editions/eclipse.toml) and split metapackages in SnigdhaOS/packages/eclipse-meta.',
      },
      {
        title: 'Fail-closed release signing',
        description:
          'BUILD_MODE=release refuses to emit signed artifacts until the official OpenPGP keyring is published after the human key ceremony.',
      },
    ],
    capabilities: [
      {
        label: 'KDE Plasma 6 Wayland live session',
        detail: 'Boots via plasma-login-manager as an unprivileged live user with passwordless sudo for installation.',
        status: 'in-development',
      },
      {
        label: 'Calamares 3.4.3 deployment pipeline',
        detail: 'Supports Btrfs, ext4, and LUKS2 targets with automatic cleanup of live-only artifacts.',
        status: 'in-development',
      },
      {
        label: 'Dracut installed-system initramfs',
        detail: 'Ships dracut and snigdhaos-dracut with ALPM lifecycle hooks; UKI disabled for the v1 contract.',
        status: 'in-development',
      },
      {
        label: 'Crystal native Rust/GTK installer',
        detail: 'Next-generation native installer platform being engineered alongside the Calamares path.',
        status: 'in-development',
      },
      {
        label: 'Official stable Eclipse ISO release',
        detail: 'Pending snigdhaos-keyring ceremony and final verification gate.',
        status: 'planned',
      },
    ],
    relatedRepos: [
      'SnigdhaOS/distributions/eclipse/iso',
      'SnigdhaOS/packages/eclipse-meta',
      'SnigdhaOS/packages/profiles',
      'SnigdhaOS/desktop/themes/plasma',
      'SnigdhaOS/installer/calamares',
      'SnigdhaOS/system/dracut',
    ],
    installationNotes: [
      'Official Eclipse ISO downloads will be published here only after release signing and verification gates pass.',
      'Builders can inspect and validate the Archiso recipe directly from SnigdhaOS/distributions/eclipse/iso using make check, make lint, and make test.',
      'Do not trust third-party mirrors claiming to host a stable Snigdha OS Eclipse ISO.',
    ],
  },
  {
    slug: 'decentralize',
    name: 'Snigdha OS Decentralize',
    tagline: 'Privacy-first, amnesic, fail-closed security OS.',
    summary:
      'An independent Arch Linux-based live operating system engineered for volatile RAM-only computing (amnesia), nftables-enforced Tor networking (NetGuard), encrypted LUKS2 persistence, and unprivileged application confinement.',
    desktop: 'Sway (Wayland)',
    architecture: 'x86_64',
    bootloader: 'UEFI Secure Boot + systemd-boot (UKI)',
    initramfs: 'Dracut + systemd-stub + dm-verity Merkle tree',
    installer: 'Live amnesic medium with optional LUKS2 persistence',
    status: 'rc',
    statusNote:
      'Release Candidate (2026.11.29-rc2 referenced in repository documentation). Undergoing system acceptance and verification — do not treat as a final stable release for high-risk operational use.',
    versionLabel: '2026.11.29-rc2 (RC)',
    repoPath: 'SnigdhaOS/distributions/decentralize/iso',
    repoUrl: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/iso',
    docsUrl: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/docs',
    portalUrl: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/web',
    audience: [
      'Privacy-focused users requiring volatile, leave-no-trace live sessions',
      'Security researchers and auditors evaluating fail-closed Linux architectures',
      'Testers participating in release-candidate validation and threat-model review',
    ],
    pillars: [
      {
        title: 'Snigdha Amnesia',
        description:
          'Volatile RAM-only tmpfs OverlayFS root with swap disabled, ensuring session state is discarded on shutdown unless explicitly stored in persistence.',
      },
      {
        title: 'Snigdha NetGuard',
        description:
          'Fail-closed nftables packet filter designed for Tor-enforced routing and anti-leak protection across network interfaces.',
      },
      {
        title: 'Encrypted persistence',
        description:
          'Optional selective storage protected by LUKS2 with Argon2id key derivation and header backup workflows.',
      },
      {
        title: 'Verified boot chain & isolation',
        description:
          'Unified Kernel Image (systemd-stub, hardened kernel, initramfs), dm-verity root verification (airootfs.erofs), Bubblewrap sandboxes, and AppArmor.',
      },
    ],
    capabilities: [
      {
        label: 'Volatile RAM-only live session (Amnesia)',
        detail: 'tmpfs OverlayFS runtime with no swap configured.',
        status: 'rc',
      },
      {
        label: 'NetGuard fail-closed Tor enforcement',
        detail: 'nftables kill switch preventing clearnet leaks when Tor is unavailable.',
        status: 'rc',
      },
      {
        label: 'LUKS2 + Argon2id optional persistence',
        detail: 'Selective encrypted storage decoupled from the verified live root.',
        status: 'rc',
      },
      {
        label: 'Snigdha Security Center (GTK 4)',
        detail: 'Desktop security control interface communicating over unprivileged D-Bus IPC.',
        status: 'rc',
      },
      {
        label: 'Penetration Center tooling',
        detail: 'Curated ethical security assessment tooling packaged as an optional module.',
        status: 'rc',
      },
      {
        label: 'Container / Docker testing image',
        detail: 'Referenced in repository README via Docker Hub (eshanized/snigdhaos-decentralize) for inspection.',
        status: 'rc',
      },
    ],
    relatedRepos: [
      'SnigdhaOS/distributions/decentralize/iso',
      'SnigdhaOS/distributions/decentralize/docs',
      'SnigdhaOS/distributions/decentralize/web',
      'SnigdhaOS/tools/distrolab',
      'SnigdhaOS/system/keyring',
    ],
    installationNotes: [
      '2026.11.29-rc2 is a Release Candidate documented in SnigdhaOS/distributions/decentralize/iso, not a final stable release.',
      'Always verify checksums and release-gate reports directly inside the official GitLab repository before booting any testing image.',
      'Review the official threat model and residual-risk documentation in SnigdhaOS/distributions/decentralize/docs.',
    ],
  },
]

export interface AppScreenshot {
  src: string
  alt: string
  caption: string
}

export interface AppCatalogEntry {
  slug: string
  name: string
  category: 'System' | 'Developer' | 'Onboarding' | 'Security' | 'Maintenance' | 'Files & Firmware'
  summary: string
  stack: string[]
  status: MaturityStatus
  repoPath: string
  repoUrl: string
  highlights: string[]
  icon?: string
  screenshot?: AppScreenshot
}

export const APPS_CATALOG: AppCatalogEntry[] = [
  {
    slug: 'atlas',
    icon: '/icons/apps/atlas.svg',
    name: 'Atlas',
    category: 'System',
    summary:
      'Kernel and boot management center for Snigdha OS and Arch Linux with libalpm safety checks and PolicyKit privileged actions.',
    stack: ['Rust', 'Qt 6 / QML', 'C++', 'Polkit'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/atlas',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/atlas',
    highlights: [
      'Rust domain engine bridged to C++20 Qt 6 controllers via CXX FFI',
      'Inspects running kernel (7.3.11-arch1-2 in live capture), GRUB 2, UEFI, mkinitcpio, DKMS, and fallback recovery posture',
      'Enforces read-only protection inside live Archiso sessions',
    ],
    screenshot: {
      src: '/screenshots/eclipse/atlas.webp',
      alt: 'Atlas Kernel and Boot Management Center running on Snigdha OS Eclipse',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session (read-only mode active).',
    },
  },
  {
    slug: 'devstudio',
    icon: '/icons/apps/devstudio.svg',
    name: 'DevStudio',
    category: 'Developer',
    summary:
      'Developer workstation and project management application integrating editor profiles, Doctor Reports, containers, and libalpm safety checks.',
    stack: ['Rust', 'Qt 6 / QML', 'C++', 'Polkit'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/devstudio',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/devstudio',
    highlights: [
      'Workstation posture dashboard covering Workspaces, Recipe Library, Project Studio, Editor Studio, Toolchains, and Containers',
      'Rust domain engine with CXX FFI bridge and C++20 Qt 6 / QML interface',
      'Tracks configuration drift for installed editors such as VS Code',
    ],
    screenshot: {
      src: '/screenshots/eclipse/devstudio.webp',
      alt: 'Snigdha DevStudio dashboard running on Snigdha OS Eclipse',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session.',
    },
  },
  {
    slug: 'setup-assistant',
    icon: '/icons/apps/setup-assistant.svg',
    name: 'Setup Assistant',
    category: 'Onboarding',
    summary:
      'Eleven-step first-boot initialization and configuration orchestrator built on a Rust workflow engine and Qt 6 QML frontend.',
    stack: ['Rust', 'Qt 6 / QML', 'C++'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/setup-assistant',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/setup-assistant',
    highlights: [
      'Guides readiness checks, mirrors, updates, hardware, drivers, desktop personalization, software, and backup readiness',
      'Detects /run/archiso and enables Live ISO Safe Mode to lock system-mutating tasks',
      'Local-only workflow with zero telemetry and optional light/dark mode toggle',
    ],
    screenshot: {
      src: '/screenshots/eclipse/setup-assistant.webp',
      alt: 'Snigdha OS Setup Assistant 11-step onboarding wizard',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session (Live ISO Safe Mode active).',
    },
  },
  {
    slug: 'welcome',
    icon: '/icons/apps/welcome.svg',
    name: 'Welcome',
    category: 'Onboarding',
    summary:
      'Desktop onboarding and first-run guidance application surfacing Getting Started, System Overview, Diagnostics, Software Guide, and a 6-item checklist.',
    stack: ['Rust', 'Qt 6 / QML', 'C++'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/welcome',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/welcome',
    highlights: [
      'Displays live kernel (7.3.11-arch1-2), architecture (x86_64), and desktop (KDE Plasma) metadata',
      'Connects directly to snigdhaos-sysrep system diagnostics and software management guidance',
      'Distinct from Plasma’s snigdhaos-plasma-welcome utility',
    ],
    screenshot: {
      src: '/screenshots/eclipse/welcome.webp',
      alt: 'Snigdha OS Welcome application home screen',
      caption: 'Captured cleanly in the Eclipse 2026.12.30 live ISO session.',
    },
  },
  {
    slug: 'updater',
    icon: '/icons/apps/updater.svg',
    name: 'Updater',
    category: 'Maintenance',
    summary:
      'Graphical rolling-release system update utility built on Arch Linux / libalpm with isolated transaction checks and Arch news advisories.',
    stack: ['Rust', 'Tauri'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/updater',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/updater',
    highlights: [
      'Checks updates against an isolated temporary pacman database to prevent partial upgrades',
      'Surfaces manual intervention advisories directly from Arch Linux news notices',
      'Tracks package count (967 packages in the captured live ISO), download size, and disk delta',
    ],
    screenshot: {
      src: '/screenshots/eclipse/updater.webp',
      alt: 'Snigdha OS Updater dashboard showing Arch Linux rolling-release safety checks',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session (offline/no configured mirror servers).',
    },
  },
  {
    slug: 'backup',
    icon: '/icons/apps/backup.svg',
    name: 'Backup',
    category: 'Maintenance',
    summary:
      'Encrypted personal-data backup and snapshot utility powered by Restic 0.20.0 (AES-256 / ChaCha20-Poly1305).',
    stack: ['Rust', 'Tauri', 'Restic 0.20.0'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/backup',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/backup',
    highlights: [
      'Uses Restic 0.20.0 with AES-256 / ChaCha20-Poly1305 encryption',
      'Dedicated views for Profiles, Repositories, Snapshots, Restore, Retention, and History',
      'Rust backend with native Tauri shell',
    ],
    screenshot: {
      src: '/screenshots/eclipse/backup.webp',
      alt: 'Snigdha OS Backup dashboard powered by Restic 0.20.0',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session.',
    },
  },
  {
    slug: 'rescue',
    icon: '/icons/apps/rescue.svg',
    name: 'Rescue',
    category: 'Maintenance',
    summary:
      'Read-only guarded system rescue and recovery workspace powered by librescue v0.1.0 for live recovery media.',
    stack: ['Rust', 'Tauri', 'librescue v0.1.0'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/rescue',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/rescue',
    highlights: [
      'Modules for Storage Topology, Installations, Boot & Firmware, Filesystem Health, Boot Repair, and SHA-256 File Recovery',
      'Runs an Operational Readiness Audit checking RAM, storage, and kernel filesystem drivers (ext4, btrfs, vfat, overlay)',
      'Quarantines boot drives read-only while running on live media',
    ],
    screenshot: {
      src: '/screenshots/eclipse/rescue.webp',
      alt: 'Snigdha OS Rescue live recovery workspace powered by librescue v0.1.0',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session.',
    },
  },
  {
    slug: 'hardware-tool',
    icon: '/icons/apps/hardware-tool.svg',
    name: 'Hardware Tool',
    category: 'System',
    summary:
      'Graphical hardware inspection and driver manager auditing GPUs, Mesa DRI, Vulkan ICDs, VA-API acceleration, and virtualization.',
    stack: ['Rust', 'Tauri', 'Polkit'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/hardware-tool',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/hardware-tool',
    highlights: [
      'Audits GPU drivers (e.g., virtio-pci inside QEMU/KVM), OpenGL/Mesa, Vulkan ICD manifests, and VA-API video acceleration',
      'Includes Driver Manager, Recommendations, Graphics APIs, Diagnostics, Virtualization, and Performance tabs',
      'Polkit-authenticated kernel module configuration',
    ],
    screenshot: {
      src: '/screenshots/eclipse/hardware-tool.webp',
      alt: 'Snigdha OS Hardware Tool dashboard inspecting Virtio GPU and graphics APIs',
      caption: 'Captured in the Eclipse 2026.12.30 QEMU/KVM live session.',
    },
  },
  {
    slug: 'firewall',
    icon: '/icons/apps/firewall.svg',
    name: 'Firewall',
    category: 'Security',
    summary:
      'Native graphical firewall management frontend built on firewalld with zones, services, ports, network bindings, and activity logs.',
    stack: ['firewalld', 'Arch Linux'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/firewall',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/firewall',
    highlights: [
      'Displays live firewalld daemon state, default zone (public), bound interfaces, and IPv4/IPv6 status',
      'Dedicated pages for Overview, Zones, Services & Ports, Network, and Activity',
      'Administrative mutations gated behind authentication',
    ],
    screenshot: {
      src: '/screenshots/eclipse/firewall.webp',
      alt: 'Snigdha Firewall overview running on firewalld',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session.',
    },
  },
  {
    slug: 'system-reporter',
    name: 'System Reporter',
    category: 'System',
    summary:
      'Diagnostic and hardware reporting utility (snigdhaos-sysrep) gathering sanitized system information for troubleshooting and issue reports.',
    stack: ['Rust'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/system-reporter',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/system-reporter',
    highlights: [
      'Produces sanitized hardware and OS diagnostic snapshots via snigdhaos-sysrep',
      'Integrated directly into the Snigdha OS Welcome System Diagnostics workflow',
    ],
  },
  {
    slug: 'snigdha-files',
    icon: '/icons/apps/snigdha-files.svg',
    name: 'Snigdha Files',
    category: 'Files & Firmware',
    summary:
      'Tabbed native file manager featuring Quick Access pins, local-only Recent Files history, and structured search queries (e.g., ext:pdf size:>10MB).',
    stack: ['Arch Linux'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/snigdha-files',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/snigdha-files',
    highlights: [
      'Multi-tab browsing with Quick Access, User Folders, and This PC sidebar',
      'Structured search bar supporting filters such as ext:pdf size:>10MB',
      'Local-only recent files history and built-in theme toggle',
    ],
    screenshot: {
      src: '/screenshots/eclipse/snigdha-files.webp',
      alt: 'Snigdha Files tabbed native file manager',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session.',
    },
  },
  {
    slug: 'firmware-center',
    icon: '/icons/apps/firmware-center.svg',
    name: 'Firmware Center',
    category: 'Files & Firmware',
    summary:
      'Native firmware update and device inspection center connected to fwupd (2.1.10 in the live capture) and LVFS remotes.',
    stack: ['fwupd 2.1.10', 'Arch Linux'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/firmware-center',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/firmware-center',
    highlights: [
      'Connects directly to the fwupd 2.1.10 daemon to enumerate discovered devices and trust remotes',
      'Dedicated sections for Overview, Devices, Firmware Updates, History, and Settings',
      'Clearly reports stale or unavailable LVFS metadata rather than assuming up-to-date status',
    ],
    screenshot: {
      src: '/screenshots/eclipse/firmware-center.webp',
      alt: 'Snigdha Firmware Center connected to fwupd 2.1.10',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session.',
    },
  },
  {
    slug: 'adaptive-power',
    icon: '/icons/apps/adaptive-power.svg',
    name: 'Snigdha Power',
    category: 'System',
    summary:
      'Adaptive power profile manager (adaptive-power) explaining every automatic profile decision across Battery Health, Hardware, and Automation.',
    stack: ['Arch Linux'],
    status: 'in-development',
    repoPath: 'SnigdhaOS/apps/system-tools/adaptive-power',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/adaptive-power',
    highlights: [
      'Explains the active constraint behind every automatic profile decision (e.g., adaptive baseline: balanced)',
      'Tracks Power Profiles, Battery Health, Hardware, Automation, Applications, and History & Diagnostics',
      'Monitors active performance requests from running applications',
    ],
    screenshot: {
      src: '/screenshots/eclipse/adaptive-power.webp',
      alt: 'Snigdha Power adaptive profile overview',
      caption: 'Captured in the Eclipse 2026.12.30 live ISO session.',
    },
  },
]

export interface GalleryItem {
  id: string
  title: string
  category: 'Desktop' | 'Boot & System' | 'Apps & Utilities' | 'Terminal'
  src: string
  alt: string
  caption: string
  note?: string
}

export const ECLIPSE_GALLERY: GalleryItem[] = [
  {
    id: 'desktop-dark',
    title: 'Dark Obsidian Desktop',
    category: 'Desktop',
    src: '/screenshots/eclipse/desktop-dark.webp',
    alt: 'Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 desktop with floating dock',
    caption: 'Clean KDE Plasma 6.8.4 Wayland session featuring top bar plasmoids, Aurora dark wallpaper, and floating dock.',
  },
  {
    id: 'desktop-light',
    title: 'Light Pearl Desktop',
    category: 'Desktop',
    src: '/screenshots/eclipse/desktop-light.webp',
    alt: 'Snigdha OS Eclipse Light Pearl KDE Plasma 6.8.4 desktop',
    caption: 'Light Pearl theme preset with frosted white dock and matching top panel.',
    note: 'Includes live-session Updater and experimental-gate installer notifications.',
  },
  {
    id: 'app-launcher',
    title: 'Custom App Launcher',
    category: 'Desktop',
    src: '/screenshots/eclipse/app-launcher.webp',
    alt: 'Snigdha OS custom frosted application launcher',
    caption: 'Custom QtQuick/QML launcher with search, category list, and power actions.',
  },
  {
    id: 'launcher-snigdha',
    title: 'First-Party Apps Search',
    category: 'Apps & Utilities',
    src: '/screenshots/eclipse/launcher-snigdha-apps.webp',
    alt: 'Launcher filtered for Snigdha OS applications',
    caption: 'Filtering "snigdha" lists Power, Files, Firewall, Rescue, DevStudio, Updater, Firmware Center, Backup, Welcome, and Appearance.',
  },
  {
    id: 'control-center',
    title: 'Control Center',
    category: 'Desktop',
    src: '/screenshots/eclipse/control-center.webp',
    alt: 'Snigdha OS custom Control Center popup',
    caption: 'Quick Dark/Light switching, Welcome App, Screenshot, Settings, Terminal, and session controls.',
  },
  {
    id: 'grub-menu',
    title: 'UEFI GRUB Boot Menu',
    category: 'Boot & System',
    src: '/screenshots/eclipse/grub-menu.webp',
    alt: 'Snigdha OS Eclipse UEFI GRUB bootloader menu',
    caption: 'Branded GRUB menu with standard, Safe Graphics (nomodeset), Speakup, Memtest86+, and UEFI firmware entries.',
  },
  {
    id: 'kdecoration',
    title: 'KDecoration3 Window Chrome',
    category: 'Desktop',
    src: '/screenshots/eclipse/kdecoration.webp',
    alt: 'KDE System Settings Window Decorations page showing SnigdhaOS theme selected',
    caption: 'Custom native SnigdhaOS window decoration plugin selected in Plasma System Settings.',
  },
  {
    id: 'dolphin-dark',
    title: 'Dolphin (Dark Obsidian)',
    category: 'Apps & Utilities',
    src: '/screenshots/eclipse/dolphin-dark.webp',
    alt: 'Dolphin file manager in Dark Obsidian theme with Órbita Libre icons',
    caption: 'KDE Dolphin styled with the SnigdhaOS Dark palette and Órbita Libre SVG icons.',
  },
  {
    id: 'dolphin-light',
    title: 'Dolphin (Light Pearl)',
    category: 'Apps & Utilities',
    src: '/screenshots/eclipse/dolphin-light.webp',
    alt: 'Dolphin file manager in Light Pearl theme with Órbita Libre light icons',
    caption: 'KDE Dolphin styled with the Light Pearl palette and high-contrast light icon set.',
  },
  {
    id: 'system-monitor',
    title: 'SnigdhaOS System Monitor',
    category: 'Boot & System',
    src: '/screenshots/eclipse/system-monitor.webp',
    alt: 'Custom SnigdhaOS Overview page in Plasma System Monitor',
    caption: 'Custom snigdhaos-overview.page dashboard tracking CPU, memory, and network activity.',
  },
  {
    id: 'fastfetch',
    title: 'Live System Specs (fastfetch)',
    category: 'Terminal',
    src: '/screenshots/eclipse/fastfetch.webp',
    alt: 'Konsole running fastfetch inside Snigdha OS Eclipse x86_64',
    caption: 'Verified specs from the booted VM: Linux 7.3.11-arch1-2, 967 packages, KDE Plasma 6.8.4, KWin Wayland, 2.63 GiB archiso.',
  },
  {
    id: 'btop',
    title: 'Kitty + btop++',
    category: 'Terminal',
    src: '/screenshots/eclipse/btop.webp',
    alt: 'Kitty terminal running btop++ system monitor inside Snigdha OS Eclipse',
    caption: 'Token-derived Kitty terminal running btop++ (1.68 GiB / 5.77 GiB RAM used in the live VM session).',
  },
  {
    id: 'kate',
    title: 'Kate (/usr/lib/snigdhaos/release)',
    category: 'Terminal',
    src: '/screenshots/eclipse/kate.webp',
    alt: 'Kate editor showing /usr/lib/snigdhaos/release identity metadata',
    caption: 'Kate developer configuration displaying canonical distribution identity metadata.',
  },
]

export const PLASMA_ECOSYSTEM = {
  repoUrl: 'https://gitlab.com/SnigdhaOS/desktop/themes/plasma',
  glassPackageUrl: 'https://gitlab.com/SnigdhaOS/packages/recipes/snigdhaos-kwin-effects-glass',
  targetVersion: 'KDE Plasma 6.8+',
  iconTheme: {
    name: 'Órbita Libre 4.5',
    svgCount: '3,036',
    detail: '1,518 dark SVGs plus 1,518 high-contrast light companion SVGs (CC BY 4.0)',
    upstreamUrl: 'https://store.kde.org/p/2384935',
  },
  layouts: [
    {
      id: 'macos',
      name: 'macOS-inspired',
      description: 'Top panel with global bar, clock, and control center paired with a floating bottom dock.',
    },
    {
      id: 'win11',
      name: 'Modern Centered',
      description: 'Unified bottom taskbar with centered launcher, workspaces, and translucent system tray.',
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Familiar full-width panel with traditional window list and quick application launcher.',
    },
  ],
  plasmoids: [
    { name: 'launcher', role: 'Application & command launcher' },
    { name: 'workspaces', role: 'Virtual desktop switcher' },
    { name: 'windowbar', role: 'Active window title & controls' },
    { name: 'clock', role: 'Minimal date, time & calendar' },
    { name: 'mediacontrol', role: 'MPRIS playback controls' },
    { name: 'sysmon', role: 'CPU, memory & thermal readout' },
    { name: 'controlcenter', role: 'Quick toggles & theme sync' },
  ],
  packages: [
    {
      name: 'snigdhaos-kdecoration',
      detail: 'Native C++ KDecoration3 window decoration plugin with rounded corners, 1px hairline outline, cached 9-patch SDF shadows, and vector traffic-light buttons.',
    },
    {
      name: 'snigdhaos-plasma-themes',
      detail: 'Global Themes (org.snigdhaos.dark, org.snigdhaos.light), Plasma Styles, Color Schemes, Aurorae v2 fallback, Konsole, btop, Kate, and VS Code themes.',
    },
    {
      name: 'snigdhaos-plasma-extensions',
      detail: '7 custom QtQuick/QML plasmoids, org.snigdhaos.aurora live wallpaper plugin, org.snigdhaos.switcher Alt+Tab cards, org.snigdhaos.smartfloat KWin script, and 3 Dolphin service menus.',
    },
    {
      name: 'snigdhaos-icon-theme',
      detail: 'Órbita Libre 4.5 dark and high-contrast light SVG icon sets, hicolor launcher emblem, and Snigdha OS brand emblems.',
    },
    {
      name: 'snigdhaos-wallpapers',
      detail: '4K & 1080p Órbita-matched Aurora Dark and Light wallpapers, complemented by 8K UHD abstract, nature, and brandmark collections.',
    },
    {
      name: 'snigdhaos-plasma-welcome',
      detail: 'PyQt6 + Kirigami onboarding helper, snigdhaos-theme-sync Dark/Light switcher, and snigdhaos-layout-switch CLI.',
    },
    {
      name: 'snigdhaos-desktop-settings',
      detail: '/etc/skel defaults for KDE, KWin, shortcuts, GTK 3/4, Wayland environment.d, Fish/Bash/Starship, plasma-login-manager, and Fastfetch.',
    },
  ],
  themeSyncCommands: [
    { cmd: 'snigdhaos-theme-sync --profile glass', desc: 'Apply mode-specific Dark Obsidian or Light Pearl Glass preset' },
    { cmd: 'snigdhaos-theme-sync --profile performance', desc: 'Disable Glass and switch cleanly to stock KWin Blur' },
    { cmd: 'snigdhaos-theme-sync --migrate-glass', desc: 'Idempotent opt-in migration with automatic kwinrc backup' },
    { cmd: 'snigdhaos-theme-sync --recover-blur', desc: 'Emergency fallback after incompatible KWin updates' },
  ],
}

export const DEVELOPER_ECOSYSTEM = [
  {
    name: 'Zsh Experience',
    path: 'SnigdhaOS/developer-environment/shells/zsh',
    url: 'https://gitlab.com/SnigdhaOS/developer-environment/shells/zsh',
    stack: 'Zsh · Everblush',
    summary: 'Modular Zsh configuration with native Eshanized Everblush prompt, secure completions, persistent history, and ZLE widgets.',
  },
  {
    name: 'Bash Experience',
    path: 'SnigdhaOS/developer-environment/shells/bash',
    url: 'https://gitlab.com/SnigdhaOS/developer-environment/shells/bash',
    stack: 'Bash · CLI',
    summary: 'Interactive Bash profile with syntax-highlighted prompts, curated developer aliases, and Git integration.',
  },
  {
    name: 'Kitty Terminal',
    path: 'SnigdhaOS/desktop/configs/terminals/kitty',
    url: 'https://gitlab.com/SnigdhaOS/desktop/configs/terminals/kitty',
    stack: 'Kitty · Tokens',
    summary: 'Token-derived Eshanized Kitty theme and diagnostics CLI (snigdhaos-kitty-config).',
  },
  {
    name: 'Kate Developer Config',
    path: 'SnigdhaOS/desktop/configs/system-apps/kate',
    url: 'https://gitlab.com/SnigdhaOS/desktop/configs/system-apps/kate',
    stack: 'KDE · Everblush',
    summary: 'System-wide /etc/xdg defaults, curated plugins, diagnostics CLI, and Plasma ownership transfer.',
  },
  {
    name: 'VS Code & Zed Profiles',
    path: 'SnigdhaOS/developer-environment/editors/zed',
    url: 'https://gitlab.com/SnigdhaOS/developer-environment/editors/zed',
    stack: 'VS Code · Zed',
    summary: 'Everblush dark/light editor themes, language settings, recommended extensions, and workspace templates.',
  },
  {
    name: 'librust Foundation',
    path: 'SnigdhaOS/libraries/librust',
    url: 'https://gitlab.com/SnigdhaOS/libraries/librust',
    stack: 'Rust Crates',
    summary: 'Shared ecosystem foundation providing snigdhaos-process, snigdhaos-platform, and snigdhaos-state.',
  },
  {
    name: 'DistroLab',
    path: 'SnigdhaOS/tools/distrolab',
    url: 'https://gitlab.com/SnigdhaOS/tools/distrolab',
    stack: 'Rust · Tauri · QEMU/KVM',
    summary: 'Automated VM-based ISO boot testing across BIOS and UEFI with serial output monitoring and assertions (v1.0.0 stable).',
  },
  {
    name: 'snigdhaos-build',
    path: 'SnigdhaOS/build-scripts/image-build',
    url: 'https://gitlab.com/SnigdhaOS/build-scripts/image-build',
    stack: 'Archiso · CLI',
    summary: 'Delegation-only CLI and edition registry coordinating ISO build, check, verify, and release workflows.',
  },
]

export const ENGINEERING_PILLARS = [
  {
    title: 'Engineering Standards (SES)',
    repoPath: 'SnigdhaOS/docs/developer/standards',
    url: 'https://gitlab.com/SnigdhaOS/docs/developer/standards',
    summary: 'Normative engineering standards, repository profiles, JSON schemas, shared GitLab CI templates, and read-only compliance tooling.',
  },
  {
    title: 'Package Profiles & Resolver',
    repoPath: 'SnigdhaOS/packages/profiles',
    url: 'https://gitlab.com/SnigdhaOS/packages/profiles',
    summary: 'Machine-readable package and application catalogs, reusable profiles, edition composition, and deterministic resolver CLI.',
  },
  {
    title: 'Cryptographic Keyring',
    repoPath: 'SnigdhaOS/system/keyring',
    url: 'https://gitlab.com/SnigdhaOS/system/keyring',
    summary: 'OpenPGP distribution signing keys, maintainer certificates, and Web Key Directory (WKD) validation for package repositories.',
  },
  {
    title: 'Dracut & Initramfs Pipeline',
    repoPath: 'SnigdhaOS/system/dracut',
    url: 'https://gitlab.com/SnigdhaOS/system/dracut',
    summary: 'Vendor Dracut configs, ALPM lifecycle hooks, atomic generation scripts, and migration tooling for installed targets.',
  },
  {
    title: 'DistroLab Automated QA',
    repoPath: 'SnigdhaOS/tools/distrolab',
    url: 'https://gitlab.com/SnigdhaOS/tools/distrolab',
    summary: 'QEMU/KVM orchestration validating live ISO boot under both BIOS and UEFI with structured assertions and reports.',
  },
  {
    title: 'WSL 2 RootFS Pipeline',
    repoPath: 'SnigdhaOS/build-scripts/wsl-rootfs',
    url: 'https://gitlab.com/SnigdhaOS/build-scripts/wsl-rootfs',
    summary: 'Arch-based WSL 2 root filesystem builder with native OOBE provisioning, SBOM output, and reproducible CI/CD workflows.',
  },
]

export const DOC_GROUPS = [
  {
    title: 'Getting Started',
    description: 'Core project philosophy, edition overview, and first-principles architecture.',
    links: [
      { label: 'Discover Snigdha OS', to: '/discover', external: false },
      { label: 'About the project', to: '/about', external: false },
      { label: 'Website guides & notes', to: '#local-guides', external: false },
    ],
  },
  {
    title: 'Installation & Releases',
    description: 'Current release availability, build recipes, and installer platforms.',
    links: [
      { label: 'Releases & verification', to: '/downloads', external: false },
      { label: 'Eclipse ISO repository', to: 'https://gitlab.com/SnigdhaOS/distributions/eclipse/iso', external: true },
      { label: 'Calamares integration', to: 'https://gitlab.com/SnigdhaOS/installer/calamares', external: true },
      { label: 'Crystal installer (Rust/GTK)', to: 'https://gitlab.com/SnigdhaOS/installer/crystal', external: true },
    ],
  },
  {
    title: 'System Architecture',
    description: 'How packages, initramfs, keyrings, and builds fit together.',
    links: [
      { label: 'Package profiles & resolver', to: 'https://gitlab.com/SnigdhaOS/packages/profiles', external: true },
      { label: 'System configuration split-packages', to: 'https://gitlab.com/SnigdhaOS/system/config', external: true },
      { label: 'Dracut initramfs pipeline', to: 'https://gitlab.com/SnigdhaOS/system/dracut', external: true },
      { label: 'Image build CLI (snigdhaos-build)', to: 'https://gitlab.com/SnigdhaOS/build-scripts/image-build', external: true },
    ],
  },
  {
    title: 'Desktop Environment',
    description: 'KDE Plasma 6 Liquid Glass styling, icons, wallpapers, and app profiles.',
    links: [
      { label: 'Desktop experience showcase', to: '/desktop', external: false },
      { label: 'Plasma 6 repository', to: 'https://gitlab.com/SnigdhaOS/desktop/themes/plasma', external: true },
      { label: 'KWin Effects Glass recipe', to: 'https://gitlab.com/SnigdhaOS/packages/recipes/snigdhaos-kwin-effects-glass', external: true },
      { label: 'Dolphin Plasma 6 config', to: 'https://gitlab.com/SnigdhaOS/desktop/configs/file-management/dolphin', external: true },
    ],
  },
  {
    title: 'Applications & Tools',
    description: 'Native system tools, developer utilities, and VM testing infrastructure.',
    links: [
      { label: 'Application catalogue', to: '/apps', external: false },
      { label: 'Atlas kernel & boot center', to: 'https://gitlab.com/SnigdhaOS/apps/system-tools/atlas', external: true },
      { label: 'DevStudio workspace app', to: 'https://gitlab.com/SnigdhaOS/apps/system-tools/devstudio', external: true },
      { label: 'DistroLab ISO validator', to: 'https://gitlab.com/SnigdhaOS/tools/distrolab', external: true },
    ],
  },
  {
    title: 'Package Management',
    description: 'Binary repositories, OpenPGP signing keys, and Arch pacman UX integration.',
    links: [
      { label: 'Core binary repository', to: 'https://gitlab.com/SnigdhaOS/packages/repositories/core', external: true },
      { label: 'OpenPGP keyring infrastructure', to: 'https://gitlab.com/SnigdhaOS/system/keyring', external: true },
      { label: 'Snigdha pacman integration', to: 'https://gitlab.com/SnigdhaOS/system/pacman', external: true },
    ],
  },
  {
    title: 'Security & Decentralize',
    description: 'Threat models, amnesic architecture, and NetGuard specifications.',
    links: [
      { label: 'Decentralize edition overview', to: '/editions/decentralize', external: false },
      { label: 'Decentralize docs platform', to: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/docs', external: true },
      { label: 'Decentralize ISO repository', to: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/iso', external: true },
    ],
  },
  {
    title: 'Engineering Standards & Contributing',
    description: 'Normative standards, shared CI templates, and contribution workflows.',
    links: [
      { label: 'Snigdha OS Engineering Standards', to: 'https://gitlab.com/SnigdhaOS/docs/developer/standards', external: true },
      { label: 'Shared Rust library (librust)', to: 'https://gitlab.com/SnigdhaOS/libraries/librust', external: true },
      { label: 'Shell library (POSIX/Bash)', to: 'https://gitlab.com/SnigdhaOS/system/shell-library', external: true },
      { label: 'Community & contributing', to: '/community', external: false },
    ],
  },
]

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Editions', to: '/editions' },
  { label: 'Desktop', to: '/desktop' },
  { label: 'Applications', to: '/apps' },
  { label: 'Projects', to: '/projects' },
  { label: 'Downloads', to: '/downloads' },
  { label: 'Documentation', to: '/docs' },
  { label: 'Community', to: '/community' },
]

export const OFFICIAL_CONTACTS = {
  gitlabOrg: 'https://gitlab.com/SnigdhaOS',
  gitlabGroup: 'https://gitlab.com/groups/SnigdhaOS',
  email: 'eshan@snigdhaos.org',
  maintainer: 'Eshan Roy',
  domain: 'https://snigdhaos.org',
}
