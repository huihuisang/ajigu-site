# ajigu Official Mascot

The user designated the supplied plush chick as ajigu's official mascot on 2026-11-02.

## Historical mascot assets

| File | Use |
| --- | --- |
| `reference.png` | Original supplied image. This is the identity reference. |
| `mascot-three-view.png` | Front, left-profile and back character reference sheet. |
| `mascot-promo-banner.png` | Wide promotional artwork with the existing studio headline. |
| `prompts.md` | Image generation prompts and identity constraints. |
| `manifest.json` | File dimensions, sizes and SHA-256 records. |

Keep the cream-white plush body, yellow hood with one yellow star, yellow sunglasses, orange beak, pink cheeks and red knitted scarf. Keep the soft plush material and rounded proportions.

The supplied reference shows the upper body. The full lower body, orange feet and rear costume details in the generated sheet are derived design details. The delivered side view faces left. Use the original reference if generated details conflict with it.

Both generated assets use the built-in image generation tool. They are project files, not temporary previews. They are not copied into the public website by the build.

## Website assets

The website uses the approved transparent microplush logo in `cat-box-microplush.png`. Keep the supplied flat `cat-box.jpg` as a historical reference. The interactive mark in `assets/cat-box.svg` is an independent vector drawing of that design. The two homepage instances in `ShyCat.astro` namespace its paint and clipping references separately. The front panel occludes the continuous cat silhouette. Keep animation pivots in the same 256-unit coordinate space. Check the open box, ear peek and return poses after changing the master. Keep the main wordmark in EB Garamond.

- `assets/logo.png` and `assets/logo.webp`: 256px square studio logo.
- `assets/favicon.png` and `assets/favicon.webp`: 64px square favicon.
- `nameplate/assets/ajigu-logo.png` and `.webp`: 128px studio attribution.
- `apps/ajigu/public/<product>/assets/ajigu-logo.png`: studio attribution in retained product pages.
- `packages/site-kit/media/ajigu.webp`: shared 128px footer mascot.
- `studio/media/ajigu.webp`: matching legacy source asset.

The product app icons and product favicons remain separate from the studio identity.

The public `assets/cat-box.svg` URL serves the same scalable artwork for existing header and signature links.

Run `node scripts/build-studio-logo.mjs` with ImageMagick and cwebp installed to regenerate the raster variants, byte counts and compatibility hashes. Agent runs use the registered task-artifacts directory. Run the brand and visual-system checks after rebuilding the site.
