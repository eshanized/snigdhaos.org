---
title: Verifying Snigdha OS Builds and Repositories Locally
description: Practical commands for auditing the Eclipse Archiso recipe, running DistroLab checks, and navigating the GitLab subgroup structure.
section: Getting Started
order: 1
updatedAt: 2026-12-31
---

Every Snigdha OS component lives in its own focused GitLab repository under `https://gitlab.com/SnigdhaOS`.

## Verifying the published Eclipse `v2026.12.31` ISO

Download the ISO, `SHA256SUMS`, and `.sig` files from the [GitLab Release](https://gitlab.com/SnigdhaOS/distributions/eclipse/iso/-/releases/v2026.12.31) (signing key: `BA39D63A09B636C3A0F389EC7B3677223C9A37AB`, `Eshan Roy <eshan@snigdhaos.org>`):

```bash
sha256sum -c SHA256SUMS
gpg --verify SHA256SUMS.sig SHA256SUMS
gpg --verify snigdhaos-eclipse-2026.12.31-x86_64.iso.sig snigdhaos-eclipse-2026.12.31-x86_64.iso
```

### Live session login

The live ISO automatically logs into KDE Plasma 6 Wayland as `live` (`/bin/zsh`). **No password is set** (locked for TTY/SSH password login), while `sudo` and 1-click Calamares launch are passwordless. If you need a password during the live session, run `sudo passwd live` in Konsole.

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
