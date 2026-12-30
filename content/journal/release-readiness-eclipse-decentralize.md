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

No official stable Eclipse ISO has been published yet. Release-tag builds (`BUILD_MODE=release`) **fail closed** until `snigdhaos-keyring` is signed and published in `[snigdhaos-core]` following the maintainer key ceremony.

## Snigdha OS Decentralize

[`SnigdhaOS/distributions/decentralize/iso`](https://gitlab.com/SnigdhaOS/distributions/decentralize/iso) documents **`2026.11.29-rc2`** as a Release Candidate for testing the amnesic tmpfs OverlayFS runtime, fail-closed NetGuard Tor enforcement, LUKS2/Argon2id persistence, and Unified Kernel Image boot chain.

Release candidates are intended for evaluation and acceptance testing, not high-risk operational anonymity.

## DistroLab v1.0.0

[`SnigdhaOS/tools/distrolab`](https://gitlab.com/SnigdhaOS/tools/distrolab) reached its initial stable release (**`v1.0.0`** on November 11, 2026), providing automated QEMU/KVM boot validation across BIOS and UEFI with serial output assertions and structured reports.
