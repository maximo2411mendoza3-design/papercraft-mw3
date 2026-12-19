from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
THUMBNAIL_MAX_SIZE = 720
WEBP_QUALITY = 84


def save_webp(image: Image.Image, destination: Path) -> None:
    has_alpha = "A" in image.getbands() or "transparency" in image.info
    converted = image.convert("RGBA" if has_alpha else "RGB")
    options = {
        "format": "WEBP",
        "quality": WEBP_QUALITY,
        "method": 6,
        "exact": True,
    }
    if "icc_profile" in image.info:
        options["icc_profile"] = image.info["icc_profile"]
    converted.save(destination, **options)


def main() -> None:
    converted_count = 0
    thumbnail_count = 0

    for source in ROOT.rglob("*.png"):
        if any(part.startswith(".") or part == "_site" for part in source.relative_to(ROOT).parts):
            continue

        with Image.open(source) as opened:
            image = ImageOps.exif_transpose(opened)
            save_webp(image, source.with_suffix(".webp"))
            converted_count += 1

            if max(image.size) <= THUMBNAIL_MAX_SIZE:
                continue

            thumbnail = image.copy()
            thumbnail.thumbnail(
                (THUMBNAIL_MAX_SIZE, THUMBNAIL_MAX_SIZE),
                Image.Resampling.LANCZOS,
            )
            save_webp(thumbnail, source.with_name(f"{source.stem}-thumb.webp"))
            thumbnail_count += 1

    print(f"Converted {converted_count} PNG files to WebP.")
    print(f"Created {thumbnail_count} 720px thumbnails.")


if __name__ == "__main__":
    main()
