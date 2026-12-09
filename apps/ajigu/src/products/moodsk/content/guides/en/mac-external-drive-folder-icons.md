---
title: "Can Mac folder icons survive an external drive or iCloud sync?"
description: "Use a test folder to check whether your route preserves a custom icon."
topic: icons
updated: "2026-12-09"
related: [mac-folder-icon-not-changing]
---

A folder's custom appearance relies on Finder information as well as the picture you see. Moving or copying a folder through a different filesystem or sync service can produce a different result even when all the documents inside it arrive.

On an external drive, select the volume in Finder and open **Get Info** to see its format. Make an empty folder on the drive, apply a distinctive icon, eject the drive, and plug it back in. Check again on a second Mac if that is part of your workflow. With iCloud Drive, wait for the test folder to sync before comparing the two Macs. Use the Info window to confirm you are inspecting the same folder.

If the icon is missing on the destination, keep your source artwork and apply it on that Mac. Avoid reformatting a drive just to change icons.

## Test the whole round trip

Choose a test folder and keep the original artwork inside as an ordinary PNG. First apply the icon locally and verify it in the Finder Info window. Copy the folder to the destination, and compare both versions before deleting any originals. For an external drive, eject it normally and check after reconnecting. APFS is an Apple filesystem. ExFAT is designed for use with Windows as well, so test the actual destination and transfer method before relying on Finder-specific appearance. [Apple's file system format guide](https://support.apple.com/guide/disk-utility/dsku19ed921c/mac)

## Check iCloud after the second Mac has downloaded the folder

Let the test folder and PNG finish syncing. Open the folder on the second Mac and check its small Info icon. If you archive projects, also extract one sample into a new location and inspect its icon there. Keeping the PNG alongside the contents gives you a way to reapply the artwork independently of what a sync or archive tool preserves.
