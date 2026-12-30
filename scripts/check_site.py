"""Check local HTML references and in-page anchors in the Virexa site."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import sys

ROOT = Path(__file__).resolve().parent.parent
ENTRY = ROOT / "index.html"


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.references = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if values.get("id"):
            self.ids.add(values["id"])
        for attr in ("src", "href"):
            value = values.get(attr)
            if value:
                self.references.append((tag, value))


def main():
    page = Page()
    page.feed(ENTRY.read_text(encoding="utf-8"))
    errors = []
    for tag, reference in page.references:
        parts = urlsplit(reference)
        if parts.scheme or parts.netloc or reference.startswith("//"):
            continue
        if parts.path:
            target = (ROOT / parts.path).resolve()
            if not target.is_relative_to(ROOT) or not target.exists():
                errors.append(f"Missing local reference: {reference}")
        elif parts.fragment and parts.fragment not in page.ids:
            errors.append(f"Missing anchor: {reference}")
    if errors:
        print("\n".join(errors))
        return 1
    print(f"Checked {len(page.references)} references in {ENTRY.name}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
