"""
Image Optimization Script for Dr Olatoye Website
Converts PNG images to WebP with target dimensions for optimal web performance.
"""

import os
from pathlib import Path
from PIL import Image

IMAGES_DIR = Path(__file__).parent / "public" / "images"

# Image inventory: filename -> (target_width, target_height)
IMAGE_SPECS = {
    "profile.png":                    (128, 128),
    "about.png":                      (720, 960),
    "cta-rocket.png":                 (160, 180),
    "testimonials-book.png":          (192, 228),
    "material-nursery-books.png":     (500, 236),
    "material-lesson-notes.png":      (500, 443),
    "material-schemes-of-work.png":   (500, 365),
    "material-exam-sheets.png":       (500, 500),
    "material-record-book.png":       (500, 257),
}

WEBP_QUALITY = 80

results = []

for filename, (tw, th) in IMAGE_SPECS.items():
    src = IMAGES_DIR / filename
    dst = IMAGES_DIR / src.stem + ".webp"

    if not src.exists():
        print(f"[SKIP] {filename} not found")
        continue

    orig_size = src.stat().st_size

    with Image.open(src) as img:
        orig_w, orig_h = img.size
        resized = img.resize((tw, th), Image.LANCZOS)
        resized.save(dst, "WEBP", quality=WEBP_QUALITY)

    webp_size = dst.stat().st_size
    savings = (1 - webp_size / orig_size) * 100

    results.append({
        "file": filename,
        "orig_fmt": f"PNG {orig_w}x{orig_h}",
        "orig_kb": orig_size / 1024,
        "webp_kb": webp_size / 1024,
        "savings": savings,
    })

# Print comparison table
header = f"{'File':<30} {'Original':<18} {'WebP KB':>8} {'Orig KB':>8} {'Savings':>8}"
sep = "-" * len(header)
print("\n" + sep)
print("  IMAGE OPTIMIZATION RESULTS")
print(sep)
print(header)
print(sep)

total_orig = 0
total_webp = 0

for r in results:
    print(f"{r['file']:<30} {r['orig_fmt']:<18} {r['webp_kb']:>7.1f} {r['orig_kb']:>7.1f} {r['savings']:>6.1f}%")
    total_orig += r["orig_kb"]
    total_webp += r["webp_kb"]

print(sep)
total_savings = (1 - total_webp / total_orig) * 100
print(f"{'TOTAL':<30} {'':18} {total_webp:>7.1f} {total_orig:>7.1f} {total_savings:>6.1f}%")
print(sep)
print(f"\nTotal PNG payload:  {total_orig:.1f} KB ({total_orig/1024:.2f} MB)")
print(f"Total WebP payload: {total_webp:.1f} KB ({total_webp/1024:.2f} MB)")
print(f"Overall savings:    {total_orig - total_webp:.1f} KB ({total_savings:.1f}%)")
