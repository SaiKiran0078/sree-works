#!/usr/bin/env python3
"""Static validation for the Sree Works GitHub Pages site."""
from html.parser import HTMLParser
from pathlib import Path
import re, sys
ROOT = Path(__file__).resolve().parents[1]
REQUIRED = ("README.md", "LICENSE", "CONTRIBUTING.md", "SECURITY.md", ".gitignore", "index.html", "html/cart.html", "html/checkout.html", "html/wishlist.html", "js/cart.js", "js/product-page.js", "js/wishlist.js")
class Parser(HTMLParser):
    def __init__(self): super().__init__(); self.refs=[]
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        for key in ("src","href"):
            v=attrs.get(key,"").strip()
            if v and not v.startswith(("#","http://","https://","mailto:","tel:","javascript:","data:")) and "{" not in v and "}" not in v:
                self.refs.append((tag,key,v.split("#",1)[0].split("?",1)[0]))
def main():
    errors=[]
    for f in REQUIRED:
        if not (ROOT/f).is_file(): errors.append(f"Missing required file: {f}")
    pages=sorted(ROOT.rglob("*.html"))
    for page in pages:
        parser=Parser()
        try: parser.feed(page.read_text(encoding="utf-8",errors="replace"))
        except Exception as e: errors.append(f"Could not parse {page.relative_to(ROOT)}: {e}"); continue
        for tag,attr,value in parser.refs:
            if not value: continue
            target=(page.parent/value).resolve()
            if not target.is_file(): errors.append(f"Broken local {attr} on {page.relative_to(ROOT)} ({tag}): {value}")
    products=sorted((ROOT/"html/products").glob("product*.html"))
    if len(products)!=12: errors.append(f"Expected 12 product pages; found {len(products)}")
    for page in products:
        src=page.read_text(encoding="utf-8",errors="replace")
        if "setupProductPage({" not in src: errors.append(f"Missing product data: {page.relative_to(ROOT)}")
        for image in re.findall(r'image:\s*["\']images/([^"\']+\.(?:jpg|jpeg|png|webp))',src,re.I):
            if not (ROOT/"images"/image).is_file(): errors.append(f"Missing product image: {image}")
    if errors:
        print("Validation failed:"); [print(" - "+e) for e in errors]; return 1
    print(f"Validation passed: {len(pages)} HTML pages, local references, 12 product pages and product images."); return 0
if __name__=="__main__": sys.exit(main())
