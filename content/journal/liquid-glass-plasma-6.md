---
title: Designing the Liquid Glass Plasma 6 Desktop
description: How Snigdha OS packages Dark Obsidian and Light Pearl presets, native KDecoration3 window chrome, 7 custom QML plasmoids, and safe fallback switching on KDE Plasma 6.
date: 2026-12-30
category: Desktop
author: Snigdha OS Maintainers
readingTime: 4
featured: true
tags:
  - plasma-6
  - kdecoration3
  - wayland
---

Snigdha OS treats desktop styling as maintainable software packaging rather than a fragile collection of copied dotfiles. The official experience lives in [`SnigdhaOS/desktop/themes/plasma`](https://gitlab.com/SnigdhaOS/desktop/themes/plasma) and targets KDE Plasma 6.8+ under Wayland.

## Split-package architecture

Every layer of the desktop is delivered as an independent Arch package so users and maintainers can update or disable individual pieces cleanly:

- **`snigdhaos-kdecoration`** — A native C++ KDecoration3 window decoration plugin featuring rounded corners, 1px hairline outlines, cached 9-patch SDF drop shadows, automatic dark/light adaptation, and crisp vector traffic-light buttons.
- **`snigdhaos-plasma-themes`** — Global Themes (`org.snigdhaos.dark` and `org.snigdhaos.light`), Plasma Styles, color schemes, Aurorae fallback, and matching terminal/editor palettes.
- **`snigdhaos-plasma-extensions`** — Seven QtQuick/QML plasmoids (`launcher`, `workspaces`, `windowbar`, `clock`, `mediacontrol`, `sysmon`, `controlcenter`), the `org.snigdhaos.aurora` live wallpaper plugin, `org.snigdhaos.switcher`, and `org.snigdhaos.smartfloat`.
- **`snigdhaos-icon-theme`** — Pairs Órbita Libre 4.5 (1,518 dark SVGs) with a high-contrast light companion set (1,518 SVGs, CC BY 4.0).

## Safe glass and blur switching

Because compositor effects can change across KWin updates, the default Glass Experience package (`snigdhaos-kwin-effects-glass`) is intentionally kept optional and independent. Users switch profiles or recover cleanly with `snigdhaos-theme-sync`:

```bash
snigdhaos-theme-sync --profile glass
snigdhaos-theme-sync --profile performance
snigdhaos-theme-sync --recover-blur
```

Global Themes avoid overwriting blur or translucency flags directly, so toggling between Dark Obsidian and Light Pearl preserves personal KWin preferences.
