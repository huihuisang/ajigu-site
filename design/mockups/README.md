# Gallery mockups

Desktop previews use a single window with rounded corners and a soft shadow.
Set `template` to `null` in `products.json` to omit device hardware. The optional
`windowInset` excludes the thin desktop rim outside a captured window, in source pixels.
Gallery tiles using device mockups display one complete WebP image. Device frames,
masks and screenshots are production inputs here; they are not browser layers.
The TUTU tile shares the localized App Store previews from its product page.
The exported WebP canvas is transparent. CSS supplies the surrounding surface;
do not flatten a background color into the device artwork.

Templates come from MockUPhone revision
`7e570f420ad91d895df926214c206d0833fb53a5`. See `templates.json` and
`../../THIRD_PARTY_NOTICES.md` for origins, credits, hashes and licenses.
`products.json` selects screenshots and devices. `screens.json` records screenshot
provenance. Screenshots use contain sizing to retain their full aspect ratio.

To export with Python 3 and Pillow installed:

```sh
task-artifacts run TASK_ID -- python3 scripts/render-mockups.py
pnpm format
```

The script updates `apps/ajigu/public/gallery/*-mockup.webp`,
`apps/ajigu/src/content/gallery.json` and `outputs.json`. Website builds consume
these checked-in images and do not need Python or a mockup service. Existing
public image URLs remain available.

TypeNote and DailyApod screenshots were captured from fresh native builds without
editing their sources. DailyApod leads with its normal APOD home, followed by
the real SkyView and SolarSystemView. The APOD home was captured on 2026-11-01
from version 2.6.8 (287), with live content and its original credit. Both Light
and Dark appearances were inspected; Light was selected for readable text.
The product screenshot selector also includes native Discoveries, APOD search
results for `Nebula`, and a Favorites list populated through the native controls.
These screenshots use live content from the same 2.6.8 (287) build.
The older media fixtures with mismatched titles were excluded. Nameplate uses a
fresh browser capture. TUTU's retained iPad mockup uses its verified native
screenshot. Go Sleep and Moodsk reuse the previously verified native screenshots.

LogLift uses a lossless capture of the installed 0.1.0 (1) app's camera-selection
home, taken on 2026-11-02 in Simplified Chinese with Dark appearance. The app was
already running; the capture did not change its source, settings, or user data.
Its full native window appears directly on the gallery card. The
former icon artwork remains available as a historical input and stable public URL.
