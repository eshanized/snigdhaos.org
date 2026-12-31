---
title: Release Readiness — Eclipse and Decentralize Status
description: A transparent look at where Snigdha OS Eclipse and Decentralize stand, why release-tag builds fail closed, and how DistroLab validates ISO images.
date: 2026-12-28
category: Releases
author: Snigdha OS Maintainers
readingTime: 3
featured: true
tags:
  - releases
  - eclipse
  - decentralize
  - distrolab
---

Accurate release communication matters more than publishing download buttons prematurely. This note summarizes the verified state of both Snigdha OS editions and our automated testing tooling.

## Snigdha OS Eclipse

The canonical Archiso builder in [`SnigdhaOS/distributions/eclipse/iso`](https://gitlab.com/SnigdhaOS/distributions/eclipse/iso) builds a single-SquashFS live medium (`/snigdha/x86_64/airootfs.sfs`) running KDE Plasma 6 Wayland with Calamares 3.4.3 and Dracut on installed targets.

**`v2026.12.31`** (x86_64, `2.72 GiB`, `945` packages) is now published on [GitLab Releases](https://gitlab.com/SnigdhaOS/distributions/eclipse/iso/-/releases/v2026.12.31), built in `--mode release` with `snigdhaos-keyring 20261230-1` in `[snigdhaos-core]`, and signed with detached OpenPGP `.sig` files (`BA39D63A09B636C3A0F389EC7B3677223C9A37AB`). Live QEMU/KVM checks verified GRUB, the graphical Plymouth boot splash, Plasma 6.8.4 Dark, 10pt Konsole with Starship (`zsh` & `bash`), and 1-click Calamares through `Summary`. The live session autologins as `live` with **no password set** (`sudo passwd live` to set one) and passwordless `sudo`. Full Calamares disk install → reboot and bare-metal GPU tests remain pending.

## Snigdha OS Decentralize

[`SnigdhaOS/distributions/decentralize/iso`](https://gitlab.com/SnigdhaOS/distributions/decentralize/iso) documents **`2026.11.29-rc2`** as a Release Candidate for testing the amnesic tmpfs OverlayFS runtime, fail-closed NetGuard Tor enforcement, LUKS2/Argon2id persistence, and Unified Kernel Image boot chain.

Release candidates are intended for evaluation and acceptance testing, not high-risk operational anonymity.

## DistroLab v1.0.0

[`SnigdhaOS/tools/distrolab`](https://gitlab.com/SnigdhaOS/tools/distrolab) reached its initial stable release (**`v1.0.0`** on November 11, 2026), providing automated QEMU/KVM boot validation across BIOS and UEFI with serial output assertions and structured reports.
