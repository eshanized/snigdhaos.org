---
title: Verifying Snigdha OS Builds and Repositories Locally
description: Practical commands for auditing the Eclipse Archiso recipe, running DistroLab checks, and navigating the GitLab subgroup structure.
section: Getting Started
order: 1
updatedAt: 2026-12-30
---

Every Snigdha OS component lives in its own focused GitLab repository under `https://gitlab.com/SnigdhaOS`.

## Inspecting the Eclipse ISO builder

```bash
git clone https://gitlab.com/SnigdhaOS/distributions/eclipse/iso.git eclipse-iso
cd eclipse-iso
make check      # Verify host build prerequisites
make lint       # Syntax and ShellCheck validation
make test       # Manifest, contract, and build-script tests
```

## Finding the right repository

- **Distributions:** `SnigdhaOS/distributions/` (Eclipse, Decentralize)
- **System tools & apps:** `SnigdhaOS/apps/system-tools/` (Atlas, DevStudio, Updater, Backup, Rescue, Hardware Tool, etc.)
- **Desktop & themes:** `SnigdhaOS/desktop/` (Plasma 6 Liquid Glass, app configs, 8K wallpapers)
- **Packages & core:** `SnigdhaOS/packages/` and `SnigdhaOS/system/` (profiles, keyring, dracut, pacman)
- **Standards & QA:** `SnigdhaOS/docs/developer/standards` and `SnigdhaOS/tools/distrolab`
