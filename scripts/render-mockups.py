"""Export gallery images from native screenshots and original app artwork."""

import hashlib
import json
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parent.parent
DESIGN = ROOT / "design/mockups"
OUTPUT = ROOT / "apps/ajigu/public/gallery"
SIZE = (1600, 1200)


def digest(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


def device_image(template, screenshot, background):
    frame = Image.open(ROOT / template["file"]).convert("RGBA")
    mask = Image.open(ROOT / template["mask"]).getchannel("A")
    points = template["screen"]
    left, top = min(p[0] for p in points), min(p[1] for p in points)
    right, bottom = max(p[0] for p in points), max(p[1] for p in points)
    bounds = (right - left, bottom - top)
    screen = Image.new("RGBA", bounds, background)
    shot = Image.open(ROOT / screenshot).convert("RGBA")
    shot = ImageOps.contain(shot, bounds, Image.Resampling.LANCZOS)
    screen.alpha_composite(shot, ((bounds[0] - shot.width) // 2, (bounds[1] - shot.height) // 2))
    layer = Image.new("RGBA", frame.size)
    layer.alpha_composite(screen, (left, top))
    layer.putalpha(ImageChops.multiply(layer.getchannel("A"), mask))
    result = Image.alpha_composite(layer, frame)
    return result.crop(result.getbbox())


def window_image(source, inset):
    window = Image.open(ROOT / source).convert("RGBA")
    if inset:
        window = ImageOps.crop(window, inset)
    window.thumbnail((1420, 970), Image.Resampling.LANCZOS)
    # Match the capture's rounded corners without adding a device bezel.
    scale = 3
    mask = Image.new("L", (window.width * scale, window.height * scale))
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, mask.width - 1, mask.height - 1), radius=mask.width * 0.024, fill=255
    )
    mask = mask.resize(window.size, Image.Resampling.LANCZOS)
    window.putalpha(ImageChops.multiply(window.getchannel("A"), mask))
    return window


def apod_widget_layout(item, template):
    home, sky, widget_source = item["screens"]
    canvas = Image.new("RGBA", SIZE)

    def phone(source, height):
        device = device_image(template, source, item["screenBackground"])
        device.thumbnail((SIZE[0], height), Image.Resampling.LANCZOS)
        return device

    def place(layer, cx, cy):
        x, y = cx - layer.width // 2, cy - layer.height // 2
        shadow = Image.new("L", SIZE)
        shadow.paste(layer.getchannel("A"), (x, y + 16))
        shade = Image.new("RGBA", SIZE)
        shade.paste((10, 12, 23, 58), (0, 0, *SIZE), shadow.filter(ImageFilter.GaussianBlur(21)))
        canvas.alpha_composite(shade)
        canvas.alpha_composite(layer, (x, y))

    place(phone(sky, 855).rotate(8, Image.Resampling.BICUBIC, expand=True), 352, 602)
    place(phone(widget_source, 905).rotate(-6, Image.Resampling.BICUBIC, expand=True), 1282, 602)
    place(phone(home, 1060), 790, 590)
    return canvas


def render_product(product, item, templates):
    if item.get("layout") == "apod-widget":
        return apod_widget_layout(item, templates[item["template"]])
    canvas = Image.new("RGBA", SIZE, (0, 0, 0, 0))
    count = len(item["screens"])
    precomposed = item.get("precomposed", False)
    if precomposed and (count != 1 or item["template"] is not None):
        raise ValueError(f"{product}: expected one complete device composition")
    cell_width = (SIZE[0] - 180) // count
    devices = []
    for source in item["screens"]:
        if precomposed:
            device = Image.open(ROOT / source).convert("RGBA")
        elif item.get("artwork"):
            device = Image.open(ROOT / source).convert("RGBA")
            device = ImageOps.contain(device, (970, 970), Image.Resampling.LANCZOS)
            mask = Image.new("L", device.size)
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, device.width, device.height), radius=device.width * 0.22, fill=255)
            device.putalpha(ImageChops.multiply(device.getchannel("A"), mask))
        elif item["template"] is None:
            device = window_image(source, item.get("windowInset", 0))
        else:
            device = device_image(templates[item["template"]], source, item["screenBackground"])
        device.thumbnail((cell_width - (22 if count > 1 else 0), 970), Image.Resampling.LANCZOS)
        devices.append(device)
    gap = 36
    x = (SIZE[0] - sum(device.width for device in devices) - gap * (count - 1)) // 2
    for device in devices:
        y = (SIZE[1] - device.height) // 2
        if item.get("template") is None and not item.get("artwork") and not precomposed:
            shadow = Image.new("L", SIZE)
            shadow.paste(device.getchannel("A"), (x, y + 22))
            shadow = shadow.filter(ImageFilter.GaussianBlur(28))
            canvas.paste((20, 23, 30, 48), (0, 0, *SIZE), shadow)
        canvas.alpha_composite(device, (x, y))
        x += device.width + gap
    return canvas


def main():
    templates = json.loads((DESIGN / "templates.json").read_text())
    products = json.loads((DESIGN / "products.json").read_text())
    outputs, gallery = {}, {}
    for product, item in products.items():
        filename = f"{product}-mockup.webp"
        canvas = render_product(product, item, templates)
        target = OUTPUT / filename
        canvas.save(target, quality=92, method=6)
        if item.get("precomposed") or item.get("layout") == "apod-widget":
            compact = canvas.resize((900, 675), Image.Resampling.LANCZOS)
            (OUTPUT / "compact").mkdir(exist_ok=True)
            compact.save(OUTPUT / "compact" / filename, quality=88, method=6)
        gallery[product] = {"file": filename, "width": SIZE[0], "height": SIZE[1]}
        outputs[product] = {
            "file": str(target.relative_to(ROOT)),
            "sha256": digest(target),
            "background": "transparent",
            "template": item.get("template"),
            "screens": [{"file": source, "sha256": digest(ROOT / source)} for source in item["screens"]],
        }
    (DESIGN / "outputs.json").write_text(json.dumps(outputs, indent=2) + "\n")
    (ROOT / "apps/ajigu/src/content/gallery.json").write_text(json.dumps(gallery, indent=2) + "\n")
    print(f"Rendered {len(outputs)} front-view mockups at {SIZE[0]}x{SIZE[1]}.")


if __name__ == "__main__":
    main()
