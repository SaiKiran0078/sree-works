#!/usr/bin/env python3
"""Lightweight static checks for the Sree Works repository.

Run from the repository root with: python tests/validate_project.py
This script uses only Python's standard library.
"""
from html.parser import HTMLParser
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
REQUIRED_FILES = (
    "README.md",
    "LICENSE",
    "CONTRIBUTING.md",
    "SECURITY.md",
    ".gitignore",
    "index.html",
    "cart.html",
    "checkout.html",
    "wishlist.html",
    "js/cart.js",
    "js/product-page.js",
    "js/wishlist.js",
)

class LocalReferenceParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for attr in ("src", "href"):
            value = attrs.get(attr, "").strip()
            if not value or value.startswith(("#", "http://", "https://", "mailto:", "tel:", "javascript:", "data:")):
                continue
            # Ignore empty hrefs and runtime-only template expressions.
            if "{" in value or "}" in value:
                continue
            self.references.append((tag, attr, value.split("#", 1)[0].split("?", 1)[0]))

def main():
    errors = []
    for relative in REQUIRED_FILES:
        if not (ROOT / relative).is_file():
            errors.append(f"Missing required file: {relative}")

    html_files = sorted(ROOT.rglob("*.html"))
    if not html_files:
        errors.append("No HTML pages were found.")

    for html_file in html_files:
        parser = LocalReferenceParser()
        try:
            parser.feed(html_file.read_text(encoding="utf-8", errors="replace"))
        except Exception as exc:
            errors.append(f"Could not parse {html_file.relative_to(ROOT)}: {exc}")
            continue

        for tag, attr, value in parser.references:
            if not value:
                continue
            target = (html_file.parent / value).resolve()
            if not target.is_file():
                errors.append(
                    f"Broken local {attr} on {html_file.relative_to(ROOT)} "
                    f"({tag}): {value}"
                )

    # Product data stores image paths relative to the site root because cart and
    # wishlist pages render those paths from the root-level HTML pages.
    product_pages = sorted((ROOT / "products").glob("product*.html"))
    if len(product_pages) != 12:
        errors.append(f"Expected 12 product pages; found {len(product_pages)}.")
    for page in product_pages:
        source = page.read_text(encoding="utf-8", errors="replace")
        if "setupProductPage({" not in source:
            errors.append(f"Missing setupProductPage product data: {page.relative_to(ROOT)}")
        for image_path in re.findall(r'\.\./images/([^"\']+\.(?:jpg|jpeg|png|webp))', source, re.I):
            if not (ROOT / "images" / image_path).is_file():
                errors.append(f"Missing product gallery image in {page.relative_to(ROOT)}: {image_path}")

    if errors:
        print("Validation failed:")
        for error in errors:
            print(f" - {error}")
        return 1

    print(f"Validation passed: {len(html_files)} HTML pages, required files, local HTML references, and product gallery images checked.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
