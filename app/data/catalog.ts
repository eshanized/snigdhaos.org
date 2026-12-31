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
  downloadUrl?: string
  downloadLabel?: string
  downloadSize?: string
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
    status: 'stable',
    statusNote:
      'Signed v2026.12.31 ISO published on GitLab Releases (built in --mode release from 9f66c36 with snigdhaos-keyring 20261230-1 in [snigdhaos-core], detached OpenPGP signatures verified with BA39D63A09B636C3A0F389EC7B3677223C9A37AB). Live QEMU/KVM smoke checks verified GRUB, graphical Plymouth splash, Plasma 6.8.4 Dark desktop, 10pt Konsole with Starship (zsh & bash), and 1-click Calamares through Summary. Full Calamares disk install → reboot and bare-metal GPU tests remain pending.',
    downloadUrl: 'https://gitlab.com/SnigdhaOS/distributions/eclipse/iso/-/releases/v2026.12.31/downloads/snigdhaos-eclipse-2026.12.31-x86_64.iso',
    downloadLabel: 'Download Eclipse ISO (2.72 GiB)',
    downloadSize: '2.72 GiB',
    versionLabel: 'v2026.12.31',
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
        detail: 'Autologins via plasma-login-manager as unprivileged user live (/bin/zsh). No password is set (locked for TTY/SSH password login); sudo and 1-click Calamares launch are passwordless. Run sudo passwd live in Konsole if a password is needed.',
        status: 'stable',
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
        label: 'Official Eclipse ISO release (v2026.12.31)',
        detail: 'Signed release built with --mode release and published with SHA256SUMS, SPDX-2.3 SBOM, provenance JSON, and detached OpenPGP .sig files.',
        status: 'stable',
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
      'Live session login: automatic login as user live (KDE Plasma 6 Wayland, /bin/zsh). No password is set (locked for TTY/SSH login); sudo and 1-click Calamares launch are passwordless. Run sudo passwd live in Konsole if you need a password.',
      'Verify after download with sha256sum -c SHA256SUMS and gpg --verify SHA256SUMS.sig SHA256SUMS (signing key BA39D63A09B636C3A0F389EC7B3677223C9A37AB).',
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
    bootloader: 'UEFI GRUB / BIOS syslinux (UKI hooks present, not default-wired)',
    initramfs: 'Archiso erofs/lzma + linux-hardened (dm-verity hooks un-wired)',
    installer: 'Live amnesic medium with optional LUKS2 persistence',
    status: 'rc',
    statusNote:
      'Release Candidate (2026.11.29-rc2 referenced in repository documentation). Undergoing system acceptance and verification — do not treat as a final stable release for high-risk operational use.',
    versionLabel: '2026.11.29-rc2 (RC)',
    downloadUrl: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/iso/-/releases/v2026.11.29-rc2/downloads/snigdhaos-decentralize-2026.11.29-x86_64.iso',
    downloadLabel: 'Download Decentralize RC2 ISO (1.43 GiB)',
    downloadSize: '1.43 GiB',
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
        title: 'Boot integrity & isolation (audit-transparent)',
        description:
          'Bubblewrap unprivileged sandboxes and AppArmor profiles isolate desktop apps. UKI and dm-verity hook/generators exist in the repository but are not wired into default boot yet per AUDIT-2026-12-26.',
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
  version?: string
  license?: string
  releaseNote?: string
  overview?: string[]
  safetyGuarantees?: Array<{ title: string; description: string }>
  architecture?: Array<{ layer: string; component: string; detail: string }>
  workflows?: Array<{ title: string; description: string }>
  gallery?: AppScreenshot[]
  integrationNotes?: Array<{ label: string; value: string; description: string }>
  buildCommands?: Array<{ label: string; command: string }>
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
      caption: 'Captured in the Eclipse 2026.12.31 live ISO session (read-only mode active).',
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
      caption: 'Captured in the Eclipse 2026.12.31 live ISO session (Live ISO Safe Mode active).',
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
      'Graphical rolling-release full-system upgrade utility for Snigdha OS and Arch Linux. Built with Rust (libupdater), C++20 Qt 6 / QML, libalpm, and a narrowly scoped PolicyKit helper.',
    stack: ['Rust', 'Qt 6 / QML', 'C++20', 'libalpm', 'Polkit'],
    status: 'in-development',
    version: '1.0.0',
    license: 'MIT',
    releaseNote: 'Source v1.0.0 on master (not yet tagged as a GitLab Release)',
    repoPath: 'SnigdhaOS/apps/system-tools/updater',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/updater',
    highlights: [
      'Enforces full system upgrades only (pacman -Syu semantics) — no per-package checkboxes that could cause partial upgrades',
      'Checks repositories inside an isolated temporary database while preserving source .db/.db.sig mtimes for accurate HTTP conditional syncs',
      'Computes a SHA-256 transaction fingerprint during preview and independently re-validates it inside the privileged helper before commit',
      'Separates the unprivileged Qt 6 / QML GUI from package installation via PolicyKit (org.snigdhaos.updater.apply-updates)',
      'Compact header-tabbed utility window with Updates, History, Notices, and toggled Settings — including System, Light, and Dark appearance modes',
      'Integrates Arch Linux RSS news advisories, .pacnew configuration alerts, reboot recommendations, and /var/log/pacman.log history parsing',
    ],
    overview: [
      'Snigdha OS Updater (snigdhaos-updater) is the official graphical system upgrade tool for Snigdha OS and Arch Linux. Rolling-release distributions demand atomic, whole-system consistency: upgrading one package against outdated shared libraries is a common cause of broken desktops. Updater enforces full-system upgrade semantics (pacman -Syu) while making the proposed change set transparent before a single file on disk is modified.',
      'The interface uses a compact, header-tabbed utility layout (780×640 default, 640×500 minimum) with the Snigdha OS brandmark, three top-level tabs (Updates, History, Notices), a context-aware refresh button, and a gear-toggled Settings sheet. When idle or up to date, the window stays quiet and centered. When updates arrive, it unfolds a searchable, sortable package list with dynamic repository filters alongside a Transaction view and a sticky full-system Upgrade bar.',
      'Every network check runs unprivileged inside a temporary pacman database directory so /var/lib/pacman/sync is never touched until you explicitly authorize an upgrade. Only when you approve the reviewed SHA-256 transaction fingerprint does the GUI invoke the dedicated PolicyKit helper to perform the real transaction.',
    ],
    safetyGuarantees: [
      {
        title: 'Full system upgrades only',
        description:
          'Partial upgrades are strictly disallowed. There are no per-package selection checkboxes, preventing mismatched shared libraries across rolling-release updates.',
      },
      {
        title: 'Isolated update checking',
        description:
          'Repository refreshes run in /tmp/snigdhaos-updater-check-* with a read-only symlink to the local installed database and mtime-preserved copies of .db/.db.sig files so HTTP If-Modified-Since checks stay accurate without mutating /var/lib/pacman/sync.',
      },
      {
        title: 'SHA-256 transaction fingerprinting',
        description:
          'Planning produces a deterministic SHA-256 fingerprint covering installs, upgrades, removals, and replacements. The privileged helper independently recomputes and validates that fingerprint before committing; any repository or local-state drift aborts safely.',
      },
      {
        title: 'Least-privilege PolicyKit boundary',
        description:
          'The GUI runs entirely unprivileged. Privileged libalpm commits are delegated to /usr/lib/snigdhaos-updater/snigdhaos-updater-helper under org.snigdhaos.updater.apply-updates with strict argument validation.',
      },
      {
        title: 'Commit-safe cancellation & no lock deletion',
        description:
          'Cancellation is disabled automatically the moment libalpm enters the commit phase to avoid half-upgraded states. The updater never runs background daemons, never auto-installs updates, and never deletes /var/lib/pacman/db.lck.',
      },
    ],
    architecture: [
      {
        layer: 'Domain Engine',
        component: 'crates/libupdater (Rust)',
        detail:
          'Wraps libalpm (alpm 5.0) and pacmanconf to share one pacman.conf policy (SigLevel, GPGDir, CacheDir, HookDir, IgnorePkg/IgnoreGroup) across both planning and execution. Handles isolated DB sync, replacement detection via replaces(), SHA-256 fingerprinting, /var/log/pacman.log parsing, Arch RSS news, .pacnew scanning, reboot heuristics, and lock inspection.',
      },
      {
        layer: 'FFI & Controllers',
        component: 'CXX Bridge + C++20 / Qt 6',
        detail:
          'Type-safe CXX bridge connects Rust functions to Qt 6 QAbstractListModel subclasses (UpdateListModel, PreviewListModel, HistoryListModel, NewsListModel) and controllers (AppController, SettingsController, HelperClient, NotificationManager). Network checks and news fetches run off the GUI thread via QThreadPool.',
      },
      {
        layer: 'Interface',
        component: 'qml/ (Qt Quick / QML)',
        detail:
          'Compact header-tabbed utility adopting live OS palette colors, fonts, and accent via SystemPalette (with System/Light/Dark override). Unifies overview hero, phase-based progress indicator (Sync, Download, Verify, Apply), collapsible technical log drawer, package browser, and transaction preview in a single virtualized ListView.',
      },
      {
        layer: 'Privileged Helper',
        component: 'crates/helper (snigdhaos-updater-helper)',
        detail:
          'Dedicated PolicyKit-authorized binary that parses strict CLI arguments, plans through shared libupdater code, verifies the approved SHA-256 transaction fingerprint, streams structured progress/log events, and commits safely.',
      },
    ],
    workflows: [
      {
        title: 'Updates & Package Browser',
        description:
          'Displays manual-intervention banners, total download size, net disk delta, and a humanized relative last-check timestamp. Filter updates by name or description, pick repositories dynamically discovered from the update set, sort by name or size, and click any card for version, size, IgnorePkg, and description details.',
      },
      {
        title: 'Transaction Preview & Fingerprint',
        description:
          'Breaks the prepared libalpm transaction into Upgrades, New dependencies, Replacements (via replaces()), and Removals — tinting high-risk removals and showing the truncated SHA-256 transaction fingerprint. Middle-elided version strings keep long package versions cleanly aligned.',
      },
      {
        title: 'Live Progress & Technical Log',
        description:
          'Replaces the overview hero in-place with a 4-stage indicator (Sync, Download, Verify, Apply), progress bar, current target, percentage, and commit-safe Cancel button. Raw transaction output lives inside a collapsible Technical log drawer that auto-expands on failure.',
      },
      {
        title: 'Pacman History',
        description:
          'Parses authoritative records directly from /var/log/pacman.log with completion/interrupted/failed badges, humanized relative timestamps (Yesterday, 2 days ago), change counts, and expandable per-package diffs showing the exact timestamp.',
      },
      {
        title: 'System Notices & Advisories',
        description:
          'Combines official Arch Linux RSS announcements (flagging manual-intervention items with a header alert badge and warning banner) with local .pacnew/.pacsave configuration merge alerts and direct advisory links.',
      },
      {
        title: 'Preferences & Appearance',
        description:
          'Centered settings sheet covering Appearance (System / Light / Dark), check on launch, periodic checks while open (15–720 min interval), desktop notifications, Arch news visibility, maximum history entries (10–500), and reset to defaults. Changes apply live without restarting.',
      },
    ],
    screenshot: {
      src: '/screenshots/eclipse/updater.webp',
      alt: 'Snigdha OS Updater showing 76 available Arch Linux and Chaotic-AUR updates with the Snigdha OS logo',
      caption: 'Compact header-tabbed Option C interface displaying 76 live updates (660.4 MiB download), 3 manual-intervention advisories, and the Snigdha OS brandmark.',
    },
    gallery: [
      {
        src: '/screenshots/apps/updater/updates.webp',
        alt: 'Updates tab listing 76 available updates with search, dynamic repository filter, and sticky upgrade bar',
        caption: 'Updates tab — unified hero status, collapsible Technical log, Packages/Transaction sub-toggle, dynamic repository filter, and sticky Upgrade System bar.',
      },
      {
        src: '/screenshots/apps/updater/preview.webp',
        alt: 'Transaction preview showing 76 upgrades, 0 removals, download and disk delta, and SHA-256 fingerprint',
        caption: 'Transaction preview — counts for Upgrades, New, Replaced, and Removed packages alongside the computed SHA-256 transaction fingerprint.',
      },
      {
        src: '/screenshots/apps/updater/progress.webp',
        alt: 'Progress view with 4-phase Sync, Download, Verify, Apply indicator and expanded Technical log drawer',
        caption: 'Progress & Technical log — in-place 4-stage phase tracker with an expandable monospace transaction log drawer.',
      },
      {
        src: '/screenshots/apps/updater/history.webp',
        alt: 'History tab displaying recent pacman transactions with relative timestamps and expandable Details',
        caption: 'History tab — authoritative transaction log parsed from /var/log/pacman.log with humanized dates and expandable package diffs.',
      },
      {
        src: '/screenshots/apps/updater/notices.webp',
        alt: 'Notices tab displaying official Arch Linux RSS advisories and manual intervention warnings',
        caption: 'Notices tab — official Arch Linux RSS announcements, manual-intervention highlighting, and direct advisory links.',
      },
      {
        src: '/screenshots/apps/updater/settings.webp',
        alt: 'Settings sheet showing System, Light, Dark theme switcher, update detection toggles, and notifications',
        caption: 'Settings sheet — live System/Light/Dark appearance switching, launch & periodic checks, desktop notifications, and history cap.',
      },
    ],
    integrationNotes: [
      {
        label: 'Deep-linking contract',
        value: 'SNIGDHAOS_UPDATER_PAGE',
        description:
          'Used by snigdhaos-setup-assistant and snigdhaos-atlas. Accepts dashboard (0), updates (1), preview (2), progress (3), history (4), notices (5), or settings (6).',
      },
      {
        label: 'PolicyKit action',
        value: 'org.snigdhaos.updater.apply-updates',
        description:
          'External callers must launch /usr/bin/snigdhaos-updater unprivileged and never execute /usr/lib/snigdhaos-updater/snigdhaos-updater-helper directly.',
      },
      {
        label: 'State & config storage',
        value: 'snigdhaos-state (XDG)',
        description:
          'Stores settings and last check metadata under XDG directories using AtomicWriter (0600 mode, sibling tempfile + fsync) with corrupt-file quarantine.',
      },
      {
        label: 'Packaging & runtime',
        value: 'packaging/PKGBUILD',
        description:
          'Requires Rust >= 1.85, CMake >= 3.22, Ninja, Qt 6 (Core, Gui, Quick, QuickControls2), libalpm >= 13.0, and Polkit.',
      },
    ],
    buildCommands: [
      {
        label: 'Configure and build (Release)',
        command: 'cmake -B build -S . -G Ninja -DCMAKE_BUILD_TYPE=Release && cmake --build build --parallel',
      },
      {
        label: 'Run Rust unit & integration tests',
        command: 'cargo test --locked',
      },
      {
        label: 'Run C++ / Qt controller & model tests',
        command: 'ctest --test-dir build --output-on-failure',
      },
      {
        label: 'Build Arch Linux package',
        command: 'cd packaging && makepkg -si',
      },
    ],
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
      caption: 'Captured in the Eclipse 2026.12.31 QEMU/KVM live session.',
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
    name: 'Snigdha OS Power',
    category: 'System',
    summary:
      'Hardware-aware adaptive power management for Snigdha OS and Arch Linux. Watches power source, battery condition, thermals, and workload to pick and explain every configuration across a native Qt 6 Widgets interface, system tray, and CLI.',
    stack: ['C++20', 'Qt 6 Widgets', 'KF6 StatusNotifierItem', 'D-Bus', 'Polkit', 'systemd'],
    status: 'in-development',
    version: '0.1.0',
    license: 'GPL-3.0-or-later',
    releaseNote: 'Source v0.1.0 on master (not yet tagged as a GitLab Release)',
    repoPath: 'SnigdhaOS/apps/system-tools/adaptive-power',
    repoUrl: 'https://gitlab.com/SnigdhaOS/apps/system-tools/adaptive-power',
    highlights: [
      'Pure C++20 deterministic policy engine with zero Qt, sysfs, or D-Bus dependencies — every automatic decision explains its deciding tier and active constraints',
      'Discovers real CPU scaling driver, per-policy EPP, ACPI platform-profile choices, GPUs, batteries, and thermal sensors — unsupported controls are never faked',
      'Redesigned top-bar pill-tabbed Bento interface (Overview, Battery & Hardware, Rules & Apps, Diagnostics) with the Snigdha OS brandmark and live QPalette light/dark theming',
      'Temporary, expiring application performance leases over D-Bus (snigdha-powerctl run --qos boost|normal|background) with battery, thermal, and per-UID quotas',
      'Coexists safely with power-profiles-daemon (Compatibility mode) and TLP, TuneD, or auto-cpufreq (read-only Observer mode) without silently stopping other services',
      'Reversible, crash-safe sysfs writes behind a strict path allowlist, server-side PolicyKit authorization, and hardened systemd sandboxing',
    ],
    overview: [
      'Snigdha OS Power (snigdhaos-adaptive-power) is the hardware-aware adaptive power management platform for Snigdha OS and compatible Arch Linux systems. Rather than asking you to pick a static profile and remember to switch it when unplugging or compiling, it monitors power source transitions (debounced), battery condition, thermal pressure, and /proc workload sampling, applies the right configuration automatically, and explains exactly why.',
      'The Power Center UI (snigdha-power-center) uses a unified top-bar pill-tabbed Bento layout spanning four consolidated views: Overview, Battery & Hardware, Rules & Apps, and Diagnostics. The header displays the official Snigdha OS brandmark alongside a live status pill, while the entire application derives colors and icons dynamically from your active system QPalette and icon theme with live light/dark switching and zero hardcoded color hacks.',
      'Three executables share one pure C++20 domain engine: the root daemon (snigdha-powerd) running under a hardened systemd sandbox, the unprivileged Qt 6 Widgets desktop client with a KStatusNotifierItem system tray, and the scriptable CLI (snigdha-powerctl). Missing hardware measurements stay explicitly unavailable instead of being fabricated as 0% or 0 W, and zero telemetry or network requests are ever made.',
    ],
    safetyGuarantees: [
      {
        title: 'Strict sysfs allowlist',
        description:
          'SysfsSettingBackend refuses relative paths, traversal segments, and neighbouring attributes. Only discovered cpufreq/policy<N>/energy_performance_preference, platform-profile/platform-profile-<N>/profile, and /sys/firmware/acpi/platform_profile paths may be written.',
      },
      {
        title: 'Server-side PolicyKit enforcement',
        description:
          'The daemon checks org.freedesktop.PolicyKit1.Authority.CheckAuthorization for every privileged mutation and fails closed on denied, unavailable, or invalid results. System policy changes require administrator authorization (auth_admin_keep).',
      },
      {
        title: 'Verified D-Bus caller identity',
        description:
          'Lease ownership comes strictly from bus connection credentials (serviceUid + unique bus name), never client-supplied strings. Invalid lookups are rejected rather than falling back to root, lease IDs are 128-bit random values, and NameOwnerChanged releases vanished clients’ leases.',
      },
      {
        title: 'Reversible, crash-safe ownership tracking',
        description:
          'Every native write records the original value and last-applied value in StateStore (pending-claim → apply → verified read-back). Rollback restores the original only if the current sysfs value still matches what Snigdha wrote — administrator edits are never overwritten.',
      },
      {
        title: 'Hardened systemd sandbox',
        description:
          'snigdha-powerd runs with ProtectSystem=strict, ProtectHome=yes, PrivateTmp=yes, NoNewPrivileges=yes, MemoryDenyWriteExecute=yes, restricted capabilities, and SystemCallArchitectures=native. ProtectKernelTunables=yes is intentionally omitted and documented because /sys must remain writable for the allowlisted controls.',
      },
      {
        title: 'No shell invocation & zero telemetry',
        description:
          'snigdha-powerctl run executes commands directly via execvp without invoking a shell, preserves exit status, and releases the lease on exit. The platform makes no network connections and collects no telemetry.',
      },
    ],
    workflows: [
      {
        title: 'Overview (Bento Control Center)',
        description:
          'Unifies Adaptive/Manual mode switching, a 5-tile interactive profile selector (Efficiency, Balanced, Performance, Sustained, Custom), Battery and Thermal telemetry tiles, a structured “Why this configuration” trace with deciding-tier and constraint chips, and inline lease revocation.',
      },
      {
        title: 'Battery & Hardware',
        description:
          'Shows charge level, estimated health (explicitly marked as full-charge ÷ design capacity), cycle count, remaining time, discharge rate, and battery temperature — collapsing cleanly on AC desktops. Lists only real exposed processor topology, per-policy EPP values, scaling governor availability, firmware platform-profile choices, and DRM graphics devices.',
      },
      {
        title: 'Rules & Apps',
        description:
          'Pairs grouped toggle-switch rows for administrator-controlled automation rules (application performance leases and automatic AC workload escalation) with the complete list of active temporary performance requests and one-click revocation.',
      },
      {
        title: 'Diagnostics & History',
        description:
          'Reports active backend ownership mode (Native, Compatibility, or read-only Observer) alongside competing power managers (power-profiles-daemon, TLP, TuneD, auto-cpufreq). Features a filterable decision timeline (All, Power, Leases, System) with event-kind indicators and Copy log export.',
      },
      {
        title: 'Offline Recovery State',
        description:
          'When snigdha-powerd is unreachable on the system bus, Overview replaces hollow dash cards with a focused status card displaying the exact reason, a one-click copyable systemctl start command, and a Retry connection button.',
      },
      {
        title: 'System Tray & CLI Lease Wrapper',
        description:
          'KStatusNotifierItem provides quick profile/mode switching and battery tooltips while pausing periodic 6-call polling when hidden. snigdha-powerctl run wraps builds or renders in an expiring lease with optional systemd-run --user cgroup v2 CPU/IO weighting (--qos boost|normal|background).',
      },
    ],
    architecture: [
      {
        layer: 'Domain Engine',
        component: 'adaptive-power-core (Pure C++20)',
        detail:
          'Typed domain model, battery maths, pure deterministic policy engine, hysteresis (debounce, latches, minimum residence), lease lifecycle, and reversible StateStore — with zero Qt, sysfs, or D-Bus dependencies.',
      },
      {
        layer: 'Hardware & Backends',
        component: 'hardware · backends · workload · monitoring',
        detail:
          'Read-only discovery over an injected FileSystem interface, allowlisted SysfsSettingBackend, composite EPP and platform-profile controllers (plus delegated PPD holds), /proc CPU/PSI workload sampling, and a steady-clock tick loop.',
      },
      {
        layer: 'Daemon & IPC',
        component: 'snigdha-powerd + adaptive-power-dbus',
        detail:
          'Root daemon running the 5-second tick loop under systemd, serving the typed org.snigdhaos.AdaptivePower1 system D-Bus interface with PolicyKit enforcement and change-only signal emission.',
      },
      {
        layer: 'Desktop UI & CLI',
        component: 'snigdha-power-center + snigdha-powerctl',
        detail:
          'Unprivileged Qt 6 Widgets application with custom Card, Chip, ToggleSwitch, ActionRow, StatusPill, ChargeBar, and FlowLayout widgets, KStatusNotifierItem tray, embedded Snigdha OS brandmark SVG, and scriptable CLI.',
      },
    ],
    screenshot: {
      src: '/screenshots/eclipse/adaptive-power.webp',
      alt: 'Snigdha OS Power Overview showing the Snigdha OS brandmark, top-bar pill tabs, interactive profile selector, battery and thermal Bento tiles, decision chips, and active leases',
      caption: 'Native 1280×800 capture of Snigdha OS Power in dark theme displaying the official Snigdha OS brandmark, consolidated 4-tab header bar, live Battery/Thermal telemetry, decision trace chips, and active performance requests.',
    },
    gallery: [
      {
        src: '/screenshots/apps/adaptive-power/overview-dark.webp',
        alt: 'Snigdha OS Power Overview tab in dark theme',
        caption: 'Overview (Dark) — Hero Adaptive/Manual switcher, 5-tile profile grid, Battery and Thermal Bento tiles, deciding-tier and constraint chips, and inline Revoke actions.',
      },
      {
        src: '/screenshots/apps/adaptive-power/overview-light.webp',
        alt: 'Snigdha OS Power Overview tab in light theme',
        caption: 'Overview (Light) — Live QPalette theme adaptation rendering elevated white surfaces on a soft neutral canvas with full contrast verification.',
      },
      {
        src: '/screenshots/apps/adaptive-power/battery-hardware-dark.webp',
        alt: 'Snigdha OS Power Battery and Hardware tab in dark theme',
        caption: 'Battery & Hardware (Dark) — Charge bar, estimated health, cycle count, discharge rate, battery temperature, and discovered CPU/EPP/platform-profile capabilities.',
      },
      {
        src: '/screenshots/apps/adaptive-power/battery-hardware-light.webp',
        alt: 'Snigdha OS Power Battery and Hardware tab in light theme',
        caption: 'Battery & Hardware (Light) — Consolidated ActionRow capability breakdown displaying only interfaces actually exposed by the hardware and kernel.',
      },
      {
        src: '/screenshots/apps/adaptive-power/rules-apps-dark.webp',
        alt: 'Snigdha OS Power Rules and Apps tab in dark theme',
        caption: 'Rules & Apps (Dark) — Custom pill toggle switches for policy rules paired directly with active temporary performance leases.',
      },
      {
        src: '/screenshots/apps/adaptive-power/rules-apps-light.webp',
        alt: 'Snigdha OS Power Rules and Apps tab in light theme',
        caption: 'Rules & Apps (Light) — Profile-tinted lease chips, remaining durations, and instant revocation controls without sparse empty pages.',
      },
      {
        src: '/screenshots/apps/adaptive-power/diagnostics-dark.webp',
        alt: 'Snigdha OS Power Diagnostics tab in dark theme',
        caption: 'Diagnostics (Dark) — Backend ownership pill, competing manager rows (power-profiles-daemon, TLP, TuneD, auto-cpufreq), filterable history timeline, and Copy log.',
      },
      {
        src: '/screenshots/apps/adaptive-power/diagnostics-light.webp',
        alt: 'Snigdha OS Power Diagnostics tab in light theme',
        caption: 'Diagnostics (Light) — Event-kind indicators, monospace timestamps, and category filters (All, Power, Leases, System).',
      },
      {
        src: '/screenshots/apps/adaptive-power/offline-dark.webp',
        alt: 'Snigdha OS Power offline recovery state in dark theme',
        caption: 'Offline Recovery (Dark) — Focused daemon-unavailable state with copyable systemctl start command and Retry connection action.',
      },
      {
        src: '/screenshots/apps/adaptive-power/offline-light.webp',
        alt: 'Snigdha OS Power offline recovery state in light theme',
        caption: 'Offline Recovery (Light) — Replaces hollow dash cards with a clear, actionable recovery prompt when snigdha-powerd is stopped.',
      },
    ],
    integrationNotes: [
      {
        label: 'System D-Bus API',
        value: 'org.snigdhaos.AdaptivePower1',
        description:
          'Typed system-bus service hosted by snigdha-powerd. Mutations are limited to SetMode, SetManualProfile, UpdateUserPolicy, RequestPerformanceLease, and ReleasePerformanceLease — no arbitrary paths or shell strings.',
      },
      {
        label: 'PolicyKit actions',
        value: 'org.snigdhaos.adaptive-power.*',
        description:
          'Separates machine-wide mode/profile changes (set-mode, set-profile; active local session) from administrator-only policy updates (update-policy; auth_admin_keep).',
      },
      {
        label: 'Layered config (schema v2)',
        value: '/etc/snigdhaos/adaptive-power.conf',
        description:
          'Loads vendor defaults (/usr/share/snigdhaos/adaptive-power/adaptive-power.conf), admin overrides (/etc/snigdhaos/adaptive-power.conf), and persisted daemon policy (/var/lib/snigdhaos/adaptive-power/user-policy.conf).',
      },
      {
        label: 'CLI & desktop flags',
        value: '--tab <0..3|name> · --page <0..6> · --tray',
        description:
          'Opens directly to overview, battery/hardware, rules/apps, or diagnostics tabs while preserving legacy --page 0..6 aliases and graceful --tray fallback when no StatusNotifier host exists.',
      },
      {
        label: 'Power manager coexistence',
        value: 'Native · Compatibility · Observer',
        description:
          'Delegates via holds when power-profiles-daemon is active (Compatibility mode) or monitors read-only when TLP, TuneD, or auto-cpufreq owns hardware controls (Observer mode).',
      },
      {
        label: 'Packaging & runtime',
        value: 'packaging/PKGBUILD',
        description:
          'Requires CMake >= 3.21, Ninja, C++20 (GCC 13+ / Clang 16+), Qt 6 (Core, Gui, Widgets, DBus, Test), KF6 StatusNotifierItem, and Polkit.',
      },
    ],
    buildCommands: [
      {
        label: 'Configure and build (dev preset with UI and tests)',
        command: 'cmake --preset dev && cmake --build --preset dev -j $(nproc)',
      },
      {
        label: 'Run all 16 unit, simulation, D-Bus, and UI smoke suites',
        command: 'QT_QPA_PLATFORM=offscreen ctest --preset dev --output-on-failure',
      },
      {
        label: 'Run a command inside a temporary performance lease',
        command: 'snigdha-powerctl run --profile performance --qos boost -- cmake --build build',
      },
      {
        label: 'Dump offscreen UI screenshots from unit_ui_smoke',
        command: 'QT_QPA_PLATFORM=offscreen SNIGDHA_AP_UI_DUMP=/tmp/uishots ./build/dev/tests/unit_ui_smoke',
      },
      {
        label: 'Build Arch Linux package',
        command: 'cd packaging && makepkg -si',
      },
    ],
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
    id: 'krunner',
    title: 'KRunner Quick Launch',
    category: 'Desktop',
    src: '/screenshots/eclipse/krunner.webp',
    alt: 'KRunner search bar centered over the Snigdha OS Eclipse Dark Obsidian desktop',
    caption: 'Centered KRunner overlay styled to match the Snigdha OS Dark Obsidian glass palette.',
  },
  {
    id: 'appearance-sync',
    title: 'Appearance & Theme Sync',
    category: 'Desktop',
    src: '/screenshots/eclipse/appearance-sync.webp',
    alt: 'SnigdhaOS Welcome Appearance & Theme Sync window switching between Dark and Light modes',
    caption: 'One-click Dark/Light switching across Plasma 6, Órbita Libre icons, GTK 3/4, Konsole, Kate, btop, micro, and VS Code, plus accent colors and schedule.',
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
    id: 'plymouth-splash',
    title: 'Plymouth Boot Splash',
    category: 'Boot & System',
    src: '/screenshots/eclipse/plymouth-splash.webp',
    alt: 'Snigdha OS Eclipse Plymouth graphical boot splash screen',
    caption: 'Branded Plymouth boot splash showing the SnigdhaOS mark and live service progress.',
  },
  {
    id: 'calamares-welcome',
    title: 'Calamares Installer Welcome',
    category: 'Boot & System',
    src: '/screenshots/eclipse/calamares-welcome.webp',
    alt: 'Snigdha OS Eclipse Calamares installer welcome step',
    caption: 'Branded 8-step Calamares installer welcome screen in the Eclipse 2026.12.31 live session.',
  },
  {
    id: 'calamares-partitions',
    title: 'Calamares Partitioning',
    category: 'Boot & System',
    src: '/screenshots/eclipse/calamares-partitions.webp',
    alt: 'Snigdha OS Eclipse Calamares storage partitioning options',
    caption: 'EFI disk selection offering Erase disk and Manual partitioning.',
  },
  {
    id: 'calamares-summary',
    title: 'Calamares Install Summary',
    category: 'Boot & System',
    src: '/screenshots/eclipse/calamares-summary.webp',
    alt: 'Snigdha OS Eclipse Calamares summary showing GPT, 1 GiB FAT32 EFI, and 29 GiB Btrfs root',
    caption: 'Pre-install summary reviewing locale, keyboard, GPT layout (1 GiB FAT32 /efi and Btrfs system partition).',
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
    alt: 'Konsole running zsh, Starship prompt, and fastfetch inside Snigdha OS Eclipse x86_64',
    caption: 'Verified specs from the booted 2026.12.31 VM: Linux 7.3.11-arch1-2, 945 packages, zsh 5.9.3, KDE Plasma 6.8.4, KWin Wayland, 2.72 GiB archiso.',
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
  {
    id: 'neovim-os-release',
    title: 'Neovim (/etc/os-release)',
    category: 'Terminal',
    src: '/screenshots/eclipse/neovim-os-release.webp',
    alt: 'Konsole running Neovim displaying /etc/os-release with IMAGE_VERSION=2026.12.31',
    caption: 'Neovim displaying canonical /etc/os-release metadata for IMAGE_VERSION=2026.12.31.',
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
  { label: 'Editions', to: '/editions' },
  { label: 'Desktop', to: '/desktop' },
  { label: 'Apps', to: '/apps' },
  { label: 'Docs', to: '/docs' },
  { label: 'Journal', to: '/journal' },
]

export const OFFICIAL_CONTACTS = {
  gitlabOrg: 'https://gitlab.com/SnigdhaOS',
  gitlabGroup: 'https://gitlab.com/groups/SnigdhaOS',
  email: 'eshan@snigdhaos.org',
  maintainer: 'Eshan Roy',
  domain: 'https://snigdhaos.org',
}

export interface BootTarget {
  id: 'eclipse' | 'decentralize' | 'wsl'
  menuLabel: string
  subtitle: string
  status: MaturityStatus
  statusLabel: string
  accent: string
  image: string
  imageAlt: string
  metaLine: string
  ctaLabel: string
  ctaTo: string
  sourceUrl: string
  summary: string
}

export const BOOT_TARGETS: BootTarget[] = [
  {
    id: 'eclipse',
    menuLabel: 'Snigdha OS Eclipse',
    subtitle: 'KDE Plasma 6.8.4 · Wayland desktop',
    status: 'in-development',
    statusLabel: 'Active dev · gated',
    accent: '#72dad0',
    image: '/screenshots/eclipse/desktop-dark.webp',
    imageAlt: 'Snigdha OS Eclipse Dark Obsidian KDE Plasma 6.8.4 Wayland desktop capture',
    metaLine: 'Linux 7.3.11-arch1-2 · x86_64 · 945 pacman pkgs · single-SquashFS Archiso',
    ctaLabel: 'Inspect Eclipse',
    ctaTo: '/editions/eclipse',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/distributions/eclipse/iso',
    summary:
      'Primary general-purpose Arch Linux desktop pairing the native KDecoration3 glass plugin, 7 custom QML plasmoids, Dracut on installed targets, and Calamares 3.4.3.',
  },
  {
    id: 'decentralize',
    menuLabel: 'Snigdha OS Decentralize',
    subtitle: 'Amnesic live OS · NetGuard Tor',
    status: 'rc',
    statusLabel: 'v2026.11.29-rc2',
    accent: '#e0b06e',
    image: '/screenshots/decentralize/dashboard.webp',
    imageAlt: 'Snigdha Security Center dashboard refusing to hide an active invariant violation',
    metaLine: 'RAM-only tmpfs OverlayFS · nftables kill switch · LUKS2 Argon2id persistence',
    ctaLabel: 'Read Decentralize brief',
    ctaTo: '/editions/decentralize',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/iso',
    summary:
      'Fail-closed privacy live environment where the Security Center surfaces every violated invariant explicitly. Stable release remains blocked pending external security audit.',
  },
  {
    id: 'wsl',
    menuLabel: 'Snigdha OS WSL',
    subtitle: 'Arch Linux WSL 2 · v1.0.0 signed',
    status: 'stable',
    statusLabel: 'v1.0.0 signed',
    accent: '#b6a4ff',
    image: '/screenshots/eclipse/fastfetch.webp',
    imageAlt: 'Snigdha OS shell and fastfetch readout inside Konsole',
    metaLine: 'wsl-base (241 MiB) · wsl-developer (626 MiB) · WSL 2.4.4+ · WSLg ready',
    ctaLabel: 'Download WSL v1.0.0',
    ctaTo: '/downloads',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/build-scripts/wsl-rootfs',
    summary:
      'Signed Arch-based WSL 2 distribution driven by packages/profiles (wsl edition), UID 1000 OOBE provisioning, password-authenticated sudo, and the snigdhaos-wsl CLI.',
  },
]

export interface ProofLedgerRow {
  id: string
  target: string
  version: string
  status: MaturityStatus
  statusLabel: string
  evidence: string
  blocker: string
  sourceUrl: string
  sourceLabel: string
  downloadUrl?: string
  downloadLabel?: string
  copySnippet?: string
  copyLabel?: string
}

export const PROOF_LEDGER: ProofLedgerRow[] = [
  {
    id: 'eclipse',
    target: 'Eclipse Desktop',
    version: 'v2026.12.31',
    status: 'stable',
    statusLabel: 'Signed release',
    evidence: 'Built in --mode release (commit 9f66c36) with signed [snigdhaos-core] packages & detached .sig files (BA39D63A...37AB). 945 packages, 2,917,738,496 B (2.72 GiB) ISO. Live QEMU/KVM verified GRUB, Plymouth, Plasma 6.8.4, Konsole 10pt + Starship, and Calamares through Summary.',
    blocker: 'Full Calamares disk install → reboot, LUKS prompt under Plymouth, bare-metal GPUs, and bundling restic for snigdhaos-backup remain untested/open.',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/distributions/eclipse/iso',
    sourceLabel: 'eclipse/iso',
    downloadUrl: 'https://gitlab.com/SnigdhaOS/distributions/eclipse/iso/-/releases/v2026.12.31/downloads/snigdhaos-eclipse-2026.12.31-x86_64.iso',
    downloadLabel: 'Download ISO (2.72 GiB)',
    copySnippet: '1a4feb3649afbbf49e7a6a1d41b71a30f48f69e56db7b17f1863725ed1549623',
    copyLabel: 'Copy SHA-256',
  },
  {
    id: 'decentralize',
    target: 'Decentralize Live',
    version: 'v2026.11.29-rc2',
    status: 'rc',
    statusLabel: 'RC2 · blocked',
    evidence: '1,535,967,232 B (1.43 GiB) ISO & OCI image eshanized/snigdhaos-decentralize:2026.11.29; SHA-256 published in README.',
    blocker: 'Stable release blocked pending external accredited audit. UKI/dm-verity hooks not wired into default boot yet.',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/iso',
    sourceLabel: 'decentralize/iso',
    downloadUrl: 'https://gitlab.com/SnigdhaOS/distributions/decentralize/iso/-/releases/v2026.11.29-rc2/downloads/snigdhaos-decentralize-2026.11.29-x86_64.iso',
    downloadLabel: 'Download ISO (1.43 GiB)',
    copySnippet: '563ef7c53454d47eb511c1adc0645bf3336dce50f04bf318e503aa9beabad3be',
    copyLabel: 'Copy SHA-256',
  },
  {
    id: 'wsl',
    target: 'Snigdha OS WSL',
    version: 'v1.0.0',
    status: 'stable',
    statusLabel: 'Signed release',
    evidence: 'Built cleanly in an isolated container from Arch snapshot 2026/12/29 with verified [snigdhaos-core] packages and detached .asc OpenPGP signatures (BA39D63A...37AB). wsl-base: 140 pkgs, 241 MiB; wsl-developer: 197 pkgs, 626 MiB. 125/125 rootfs + 55/55 archive checks passed.',
    blocker: 'Windows WSL 2 runtime smoke test (tests/test-wsl.ps1), Trivy CVE scan, Syft cross-check, and rebuild-B reproducibility comparison have not yet been run on Windows/CI.',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/build-scripts/wsl-rootfs',
    sourceLabel: 'wsl-rootfs',
    downloadUrl: 'https://gitlab.com/SnigdhaOS/build-scripts/wsl-rootfs/-/releases/v1.0.0',
    downloadLabel: 'Download WSL v1.0.0',
    copySnippet: '1282e6d3c8ad3aede178b85638faa35b9428eca35942fc3103006e33008ae37a',
    copyLabel: 'Copy base SHA-256',
  },
  {
    id: 'distrolab',
    target: 'DistroLab',
    version: 'v1.0.0',
    status: 'stable',
    statusLabel: 'Stable',
    evidence: 'GitLab Release v1.0.0 verified. Rust + Tauri 2 QEMU/KVM harness running BIOS/UEFI boot assertions & QMP captures.',
    blocker: 'Not yet wired as the default CI gate inside Eclipse and Decentralize pipelines.',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/tools/distrolab',
    sourceLabel: 'tools/distrolab',
  },
  {
    id: 'crystal',
    target: 'Crystal Installer',
    version: '0.1.0',
    status: 'in-development',
    statusLabel: 'Experimental',
    evidence: 'GTK 4 frontend with unprivileged-to-root Rust D-Bus + Polkit engine (secrets via fd passing only).',
    blocker: 'Packaged daemon fails closed until canonical ISO, keyring ceremony, and package publication close.',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/installer/crystal',
    sourceLabel: 'installer/crystal',
  },
  {
    id: 'reptilewm',
    target: 'ReptileWM',
    version: 'Phase 1',
    status: 'architecture',
    statusLabel: 'Prototype',
    evidence: 'Nested Wayland compositor built on Qt 6 WaylandCompositor validated in isolated runtime directory.',
    blocker: 'Proof of feasibility only — not a production desktop environment.',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/reptilewm/ReptileDM',
    sourceLabel: 'ReptileDM',
  },
  {
    id: 'panda',
    target: 'Panda Browser',
    version: 'Experimental',
    status: 'in-development',
    statusLabel: 'Active dev',
    evidence: 'Downstream Mozilla Firefox (Gecko + SpiderMonkey) build with Panda Home and non-locking privacy defaults.',
    blocker: 'Experimental repository under experimental/panda; coexists with stock Firefox.',
    sourceUrl: 'https://gitlab.com/SnigdhaOS/apps/browser/panda',
    sourceLabel: 'apps/browser/panda',
  },
]

export interface AppBoundary {
  pair: string
  leftName: string
  leftOwns: string
  rightName: string
  rightOwns: string
}

export const APP_BOUNDARIES: AppBoundary[] = [
  {
    pair: 'welcome-setup',
    leftName: 'Welcome',
    leftOwns: 'Ongoing guidance, software discovery, system overview, diagnostics launch (snigdhaos-sysrep), and 6-item learning checklist.',
    rightName: 'Setup Assistant',
    rightOwns: 'One-time first-boot orchestration (11 steps): readiness gating, mirrors, updates, drivers, personalization, and Safe Mode detection.',
  },
  {
    pair: 'backup-rescue',
    leftName: 'Backup',
    leftOwns: 'Routine encrypted personal-data protection on a running system via Restic, oo7 credentials, retention pruning, and systemd timers.',
    rightName: 'Rescue',
    rightOwns: 'Emergency offline recovery when the installed OS cannot boot: read-only quarantine mounts, boot repair, and SHA-256 file rescue.',
  },
  {
    pair: 'calamares-crystal',
    leftName: 'Calamares 3.4.3',
    leftOwns: 'Current Eclipse deployment path using unmodified upstream tarballs, SquashFS unpackfs, and fail-closed snigdhaosverify.',
    rightName: 'Crystal 0.1.0',
    rightOwns: 'Next-generation native GTK 4 + Rust D-Bus/Polkit installer under active development; fails closed until release gates pass.',
  },
]

export interface CraftArtwork {
  id: string
  title: string
  collection: 'Brandmark' | 'Abstract'
  polarity: 'dark' | 'light'
  src: string
  method: string
  concept: string
  repoUrl: string
  span: 'wide' | 'tall' | 'standard'
}

export const CRAFT_VAULT: CraftArtwork[] = [
  {
    id: 'negative-space',
    title: '03 Negative Space',
    collection: 'Brandmark',
    polarity: 'light',
    src: '/artwork/brandmark-negative-space.webp',
    method: 'Native 8K C++17/OpenMP stepped plane & shadow-cavity raycaster',
    concept: 'Arctic-platinum architectural planes revealing the official #6495ED silhouette as a recessed cutout.',
    repoUrl: 'https://gitlab.com/SnigdhaOS/desktop/assets/branding/brandmark',
    span: 'wide',
  },
  {
    id: 'spectral-refraction',
    title: '14 Spectral Refraction',
    collection: 'Abstract',
    polarity: 'dark',
    src: '/artwork/abstract-spectral-refraction.webp',
    method: 'Native 8K C++17/OpenMP 11-wavelength Cauchy dispersion raytracer',
    concept: 'Smoked borosilicate prism splitting a slender beam across a dark satin surface.',
    repoUrl: 'https://gitlab.com/SnigdhaOS/desktop/assets/wallpapers/abstract',
    span: 'standard',
  },
  {
    id: 'blueprint-identity',
    title: '18 Blueprint Identity',
    collection: 'Brandmark',
    polarity: 'dark',
    src: '/artwork/brandmark-blueprint.webp',
    method: 'Native 8K C++17/OpenMP precision CAD grid & hatched blueprint renderer',
    concept: 'Prussian navy drafting geometry, tangent construction arcs, and vector stroke.',
    repoUrl: 'https://gitlab.com/SnigdhaOS/desktop/assets/branding/brandmark',
    span: 'standard',
  },
  {
    id: 'abstract-architecture',
    title: '02 Abstract Architecture',
    collection: 'Abstract',
    polarity: 'dark',
    src: '/artwork/abstract-architecture.webp',
    method: '16-bit HDRI Lanczos 8K master',
    concept: 'Cantilevered matte basalt slabs grazed by cyber coral and pistachio bounce light.',
    repoUrl: 'https://gitlab.com/SnigdhaOS/desktop/assets/wallpapers/abstract',
    span: 'standard',
  },
  {
    id: 'ceramic-blue',
    title: '10 Ceramic Blue',
    collection: 'Brandmark',
    polarity: 'light',
    src: '/artwork/brandmark-ceramic-blue.webp',
    method: 'Native 8K C++17/OpenMP subsurface ceramic & penumbra renderer',
    concept: 'Matte-glazed Cornflower porcelain relief sculpted inside a cool alabaster studio.',
    repoUrl: 'https://gitlab.com/SnigdhaOS/desktop/assets/branding/brandmark',
    span: 'standard',
  },
  {
    id: 'topographic-signature',
    title: '17 Topographic Signature',
    collection: 'Brandmark',
    polarity: 'dark',
    src: '/artwork/brandmark-topographic.webp',
    method: 'Native 8K C++17/OpenMP heightfield hillshade & contour renderer',
    concept: 'Basalt terrain inlaid with anti-aliased #6495ED isolines elevating into the logo plateau.',
    repoUrl: 'https://gitlab.com/SnigdhaOS/desktop/assets/branding/brandmark',
    span: 'wide',
  },
  {
    id: 'frozen-motion',
    title: '10 Frozen Motion',
    collection: 'Abstract',
    polarity: 'light',
    src: '/artwork/abstract-frozen-motion.webp',
    method: 'Native 8K C++17/OpenMP SDF raymarcher (2×2 SSAA)',
    concept: 'Frosted alabaster twisted ceramic ribbon with delicate rim transmission.',
    repoUrl: 'https://gitlab.com/SnigdhaOS/desktop/assets/wallpapers/abstract',
    span: 'standard',
  },
  {
    id: 'topographic-dreams',
    title: '16 Topographic Dreams',
    collection: 'Abstract',
    polarity: 'dark',
    src: '/artwork/abstract-topographic-dreams.webp',
    method: 'Native 8K C++17/OpenMP terrain heightfield raymarcher',
    concept: 'Terraced dark basalt ridges veined with metallic cyan-teal and pistachio contours.',
    repoUrl: 'https://gitlab.com/SnigdhaOS/desktop/assets/wallpapers/abstract',
    span: 'standard',
  },
]

export interface EcosystemLayer {
  id: string
  label: string
  role: string
  nodes: Array<{ name: string; detail: string; url: string }>
}

export const ECOSYSTEM_LAYERS: EcosystemLayer[] = [
  {
    id: 'standards',
    label: 'Standards & foundation',
    role: 'Shared governance, CI contracts, and memory-safe primitives.',
    nodes: [
      { name: 'SES v1.1.0', detail: 'SES-01 to SES-08 standards & GitLab CI templates', url: 'https://gitlab.com/SnigdhaOS/docs/developer/standards' },
      { name: 'librust', detail: 'Process, os-release, XDG, and atomic file primitives', url: 'https://gitlab.com/SnigdhaOS/libraries/librust' },
      { name: 'system/keyring', detail: 'OpenPGP signing & WKD trust infrastructure', url: 'https://gitlab.com/SnigdhaOS/system/keyring' },
      { name: 'system/dracut', detail: 'Vendor configs & ALPM initramfs hooks', url: 'https://gitlab.com/SnigdhaOS/system/dracut' },
    ],
  },
  {
    id: 'packages',
    label: 'Package & build authority',
    role: 'Deterministic package manifests and signed repository ingestion.',
    nodes: [
      { name: 'packages/profiles', detail: '208 packages · 34 apps · 12 profiles · 2 editions', url: 'https://gitlab.com/SnigdhaOS/packages/profiles' },
      { name: 'repositories/core', detail: '[snigdhaos-core] signed Pages publisher', url: 'https://gitlab.com/SnigdhaOS/packages/repositories/core' },
      { name: 'snigdhaos-build', detail: 'Delegation-only CLI & edition registry', url: 'https://gitlab.com/SnigdhaOS/build-scripts/image-build' },
      { name: 'themes/plasma', detail: '7 modular Plasma 6 packages + Órbita Libre 4.5', url: 'https://gitlab.com/SnigdhaOS/desktop/themes/plasma' },
    ],
  },
  {
    id: 'qa',
    label: 'Automated verification',
    role: 'Untrusted-ISO testing across firmware generations.',
    nodes: [
      { name: 'DistroLab v1.0.0', detail: 'Rust + Tauri 2 QEMU/KVM BIOS & UEFI runner', url: 'https://gitlab.com/SnigdhaOS/tools/distrolab' },
      { name: 'Serial assertions', detail: 'Regex boot assertions, QMP screendumps & reports', url: 'https://gitlab.com/SnigdhaOS/tools/distrolab' },
    ],
  },
  {
    id: 'targets',
    label: 'Runtime targets',
    role: 'Three distinct Arch-based delivery environments.',
    nodes: [
      { name: 'Eclipse Desktop', detail: 'Plasma 6.8.4 Wayland + Calamares 3.4.3', url: '/editions/eclipse' },
      { name: 'Decentralize Live', detail: 'Amnesic RAM-only + NetGuard Tor (RC2)', url: '/editions/decentralize' },
      { name: 'Snigdha OS WSL', detail: 'Arch WSL 2 developer rootfs + OOBE', url: 'https://gitlab.com/SnigdhaOS/build-scripts/wsl-rootfs' },
    ],
  },
  {
    id: 'lab',
    label: 'Experimental frontier',
    role: 'Long-horizon native desktop, installer, and browser work.',
    nodes: [
      { name: 'Crystal 0.1.0', detail: 'Native GTK 4 + Rust D-Bus/Polkit installer', url: 'https://gitlab.com/SnigdhaOS/installer/crystal' },
      { name: 'ReptileWM', detail: 'Phase 1 Qt 6 WaylandCompositor prototype', url: 'https://gitlab.com/SnigdhaOS/reptilewm/ReptileDM' },
      { name: 'Panda Browser', detail: 'Gecko/Firefox downstream with Panda Home', url: 'https://gitlab.com/SnigdhaOS/apps/browser/panda' },
    ],
  },
]
