---
title: "What permissions does a Mac live wallpaper app need?"
description: "Distinguish choosing a local clip from giving an app access to screen content or other files."
topic: wallpaper
updated: "2026-12-09"
related: [choose-a-mac-live-wallpaper-app]
---

> The Moodsk steps in this guide apply to builds with **Video Wallpaper** or **Live Scenes** in Wallpapers.

A wallpaper renderer can draw a background using a file you choose or a scene it generates itself. The request to open a chosen clip is different from permission to record your screen or browse entire folders.

## Check what the wallpaper app can read

Before approving a request, read its name and the explanation shown in macOS. In **System Settings > Privacy & Security**, review what the app already has access to. If an app combines wallpaper with another tool, check which specific feature uses the permission. Try the simple background workflow first and approve only what you intend to use.

## Review optional permissions

Moodsk's live scenes render locally. Its video wallpaper opens the clip you pick in the system file picker. Window coordinates used to tell whether a window covers a display are separate from recording the content of that window. [Apple on screen recording and window metadata](https://developer.apple.com/videos/play/wwdc2019/701/?time=930)
