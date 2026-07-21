#!/usr/bin/env python3
"""
Image sourcing pipeline for The Tribe Inn.
=========================================

Downloads imagery into `public/images/` and writes a licence manifest to
`public/images/manifest.json`.

Two sources, chosen deliberately:

  wikimedia  Real photographs of the actual locations (Chitkul, Baspa river,
             Sangla, Kinnaur). Licences are CC BY-SA / CC BY / public domain:
             commercial use is permitted, attribution is REQUIRED. Every
             attribution is recorded in the manifest and rendered on /credits.

  unsplash   Generic thematic photography (coffee, interiors, food, campfire).
             The Unsplash Licence permits commercial use with no attribution.

CC BY-NC results are never used: this is a commercial hospitality site and
non-commercial licences would not permit it.

Each entry is tagged `depicts`:
  region    - real scenery of the actual area. Honest to publish as-is.
  property  - stands in for the inn's own rooms/cafe/food. MUST be replaced
              with genuine photography before launch. Listed in the manifest
              so the swap is a lookup, not an archaeology exercise.

Usage:
    python3 scripts/fetch-images.py            # fetch anything missing
    python3 scripts/fetch-images.py --force    # re-fetch everything
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
import time
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "images"
MANIFEST = OUT_DIR / "manifest.json"

UA = "TribeInnSiteBuild/1.0 (https://thetribeinn.com; contact: thetribeinn@gmail.com)"
TARGET_WIDTH = 2000

# --------------------------------------------------------------------------
# Image specifications: slot id -> (source, query, depicts)
# The slot id matches the MediaPlaceholder `id` in src/lib/content/*.ts,
# so wiring up is a direct lookup.
# --------------------------------------------------------------------------

SPECS: list[dict] = []


def region(slot: str, query: str, source: str = "wikimedia", pick: int = 0):
    SPECS.append({"slot": slot, "source": source, "query": query,
                  "depicts": "region", "pick": pick})


def prop(slot: str, query: str, source: str = "unsplash", pick: int = 0):
    SPECS.append({"slot": slot, "source": source, "query": query,
                  "depicts": "property", "pick": pick})


# --- Home -----------------------------------------------------------------
region("hero", "Sangla Valley Kinnaur mountains")
prop("about", "wooden cabin bedroom mountain view", pick=0)
region("g1", "Rakcham Kinnaur village valley")
prop("g2", "wood panelled hotel room window", pick=1)
region("g3", "Milky Way Himalaya night sky", pick=0)
prop("g4", "breakfast table rustic wood", pick=0)
prop("g5", "campfire night friends", pick=0)
region("g6", "deodar forest Himachal Pradesh")
region("g7", "apple orchard Himachal Pradesh Kinnaur")
prop("g8", "mountain terrace balcony view", pick=1)
region("g9", "Baspa River Sangla")
region("g10", "Kinner Kailash snow peaks")

# --- Cafe -----------------------------------------------------------------
prop("cafe-hero", "north indian food spread rustic table", pick=0)
prop("cafe-fire", "fireplace cosy restaurant evening", pick=0)
prop("m-breakfast", "paratha indian breakfast plate", pick=0)
prop("m-lunch", "indian thali meal platter", pick=0)
prop("m-dinner", "indian curry dinner spread candlelight", pick=0)
prop("m-snacks", "pakora indian snacks fried", pick=0)
prop("m-bev", "masala chai and coffee cups", pick=0)
prop("m-dessert", "apple crumble dessert bowl", pick=0)

# --- Expeditions ----------------------------------------------------------
region("exp-hero", "Himalaya trekking trail Himachal")
region("star-hero", "Milky Way mountains astrophotography", pick=1)
region("star-card", "starry night sky mountains", pick=2)
region("star-g1", "Milky Way galaxy night", pick=3)
prop("star-g2", "telescope silhouette night sky", pick=0)
region("star-g3", "star trails long exposure mountains", pick=0)
prop("star-g4", "bonfire under stars camping", pick=1)
prop("yoga-hero", "yoga sunrise mountain terrace", pick=0)
prop("yoga-card", "yoga meditation mountains", pick=1)
prop("yoga-g1", "yoga mat sunrise outdoor", pick=2)
region("yoga-g2", "river meditation stones Himalaya", pick=1)
region("yoga-g3", "pine forest walking trail", pick=1)
prop("yoga-g4", "healthy bowl vegetarian food", pick=0)
region("adv-hero", "Himalayan meadow trek Himachal Pradesh", pick=1)
region("adv-card", "Himalaya mountain trekking", pick=2)
region("adv-g1", "high altitude meadow trekking", pick=2)
prop("adv-g2", "tent camping mountains night", pick=0)
region("adv-g3", "mountain river rapids Himalaya", pick=0)
region("adv-g4", "Kinnaur traditional village houses", pick=0)

# --- Adventures (new section on the Rakchham page) ------------------------
prop("adv-rock-climbing", "rock climbing cliff outdoor", pick=0)
prop("adv-bouldering", "bouldering boulder climbing outdoor", pick=0)
region("adv-hiking", "hiking Himalaya mountain path", pick=3)
region("adv-nature-trails", "forest nature trail mountains", pick=2)
region("adv-village-walks", "Himachal village stone houses", pick=1)
region("adv-riverside-walks", "river valley walk meadow", pick=2)
prop("adv-camping", "camping tents alpine meadow", pick=1)
region("adv-bird-watching", "Himalayan bird wildlife", pick=0)
region("adv-stargazing", "night sky stars mountain silhouette", pick=4)
prop("adv-photography", "photographer camera mountains", pick=0)

# --- Nearby attractions ---------------------------------------------------
region("near-baspa", "Baspa River Kinnaur", pick=1)
region("near-rakchham", "Rakcham Kinnaur", pick=0)
region("near-meadows", "Sangla meadow Himachal Pradesh", pick=1)
region("near-chitkul", "Chitkul Kinnaur", pick=0)
region("near-orchards", "apple orchard Kinnaur harvest", pick=1)
region("near-kinnauri-homes", "Kinnauri traditional wooden architecture", pick=1)
region("near-trails", "mountain trail Himalaya hiking path", pick=4)

# --- Cafe: coffee experience ----------------------------------------------
prop("coffee-espresso", "espresso shot coffee cup", pick=0)
prop("coffee-cappuccino", "cappuccino latte art cup", pick=0)
prop("coffee-latte", "cafe latte glass milk", pick=0)
prop("coffee-americano", "black americano coffee cup", pick=1)
prop("coffee-pourover", "pour over coffee brewing v60", pick=0)
prop("coffee-house", "coffee beans roasted rustic", pick=0)

# --- Cafe: featured dishes + gallery --------------------------------------
prop("dish-siddu", "steamed bread himachali food", pick=1)
prop("dish-thali", "indian thali brass plate", pick=1)
prop("dish-trout", "pan seared trout fish plate", pick=0)
prop("dish-crumble", "apple walnut crumble dessert", pick=1)
prop("cafe-g1", "cafe interior wooden warm", pick=0)
prop("cafe-g2", "barista pouring coffee", pick=0)
prop("cafe-g3", "friends eating cafe table", pick=0)
prop("cafe-g4", "wooden cafe counter mountain", pick=1)
region("cafe-g5", "Himalayan cafe mountain village", pick=0)
prop("cafe-g6", "hot chocolate mug cosy", pick=0)

# --- New properties -------------------------------------------------------
region("sangla-hero", "Sangla valley Himachal Pradesh", pick=2)
region("sangla-about", "Sangla Himachal Pradesh village", pick=1)
prop("sangla-room", "hotel room wooden mountain view", pick=2)
region("sangla-g1", "Sangla valley river", pick=3)
region("sangla-g2", "Kamru fort Sangla", pick=0)
region("sangla-g3", "Sangla Kinnaur mountains", pick=4)

region("tapri-hero", "Satluj river Kinnaur valley", pick=0)
region("tapri-about", "Kinnaur highway mountains Satluj", pick=1)
prop("tapri-room", "simple guesthouse room mountains", pick=0)
region("tapri-g1", "Sutlej river gorge Himachal", pick=1)
region("tapri-g2", "Kinnaur road cliffs", pick=0)
region("tapri-g3", "Himachal river valley pines", pick=2)

region("bari-hero", "Kinnaur mountain village terraced fields", pick=0)
region("bari-about", "Himachal Pradesh apple village mountains", pick=2)
prop("bari-room", "cosy wooden room mountain retreat", pick=3)
region("bari-g1", "Kinnaur valley terraced farming", pick=1)
region("bari-g2", "Himalayan village pine forest", pick=3)
region("bari-g3", "Kinnaur snow mountains village", pick=2)


# --------------------------------------------------------------------------
# Fetchers
# --------------------------------------------------------------------------

def http_get(url: str, timeout: int = 45) -> bytes:
    """Fetch via curl.

    Unsplash rejects urllib with a 401 regardless of User-Agent, but serves
    curl normally, so we shell out rather than fight it.
    """
    res = subprocess.run(
        ["curl", "-fsSL", "--max-time", str(timeout), "-A", UA, url],
        capture_output=True,
    )
    if res.returncode != 0:
        raise RuntimeError(f"curl exit {res.returncode}: {res.stderr.decode()[:120]}")
    return res.stdout


def strip_html(raw: str) -> str:
    return re.sub(r"<[^>]+>", "", raw or "").strip()


def wikimedia_search(query: str, pick: int) -> dict | None:
    """Find a real photograph of an actual place on Wikimedia Commons."""
    api = (
        "https://commons.wikimedia.org/w/api.php?action=query&generator=search"
        f"&gsrsearch={urllib.parse.quote(query)}&gsrnamespace=6&gsrlimit=25"
        "&prop=imageinfo&iiprop=url|extmetadata|size|mime"
        f"&iiurlwidth={TARGET_WIDTH}&format=json"
    )
    try:
        data = json.loads(http_get(api))
    except Exception as e:
        print(f"    ! commons query failed: {e}")
        return None

    pages = list(data.get("query", {}).get("pages", {}).values())
    # Commons returns arbitrary order; sort for determinism.
    pages.sort(key=lambda p: p.get("index", 0))

    candidates = []
    for p in pages:
        info = (p.get("imageinfo") or [{}])[0]
        meta = info.get("extmetadata", {})
        lic = (meta.get("LicenseShortName", {}).get("value") or "").lower()
        mime = info.get("mime", "")

        if "nc" in lic.replace("cc by-sa", "").replace("cc by", ""):
            continue                       # never use non-commercial
        if mime not in ("image/jpeg", "image/png"):
            continue                       # skip svg/gif/tif
        w, h = info.get("width", 0), info.get("height", 0)
        if w < 1400 or h == 0:
            continue
        if w / h < 1.2:
            continue                       # want landscape for hero/cards

        candidates.append({
            "url": info.get("thumburl") or info.get("url"),
            "page": info.get("descriptionurl", ""),
            "licence": meta.get("LicenseShortName", {}).get("value", "unknown"),
            "author": strip_html(meta.get("Artist", {}).get("value", "")) or "Unknown",
            "title": p.get("title", "")[5:],
            "source": "Wikimedia Commons",
        })

    if not candidates:
        return None
    return candidates[min(pick, len(candidates) - 1)]


def unsplash_search(query: str, pick: int) -> dict | None:
    """Search Unsplash's public JSON endpoint (no API key required).

    Unsplash+ ("premium_photo" / plus.unsplash.com) results are excluded:
    those require a paid subscription and are NOT covered by the free
    Unsplash Licence, so publishing one would be a licence breach.
    """
    api = (
        "https://unsplash.com/napi/search/photos"
        f"?query={urllib.parse.quote(query)}&per_page=30&orientation=landscape"
    )
    try:
        data = json.loads(http_get(api))
    except Exception as e:
        print(f"    ! unsplash query failed: {e}")
        return None

    candidates = []
    for r in data.get("results", []):
        raw = r.get("urls", {}).get("raw", "")
        if "premium_photo" in raw or "plus.unsplash.com" in raw:
            continue                       # paid Unsplash+ content
        if r.get("width", 0) < 1600:
            continue
        base = raw.split("?")[0]
        candidates.append({
            "url": f"{base}?w={TARGET_WIDTH}&q=80&fm=jpg&fit=max",
            "page": f"https://unsplash.com/photos/{r.get('id')}",
            "licence": "Unsplash Licence",
            "author": r.get("user", {}).get("name", "Unsplash contributor"),
            "title": (r.get("alt_description") or query)[:120],
            "source": "Unsplash",
        })

    if not candidates:
        return None
    return candidates[min(pick, len(candidates) - 1)]


def main() -> int:
    force = "--force" in sys.argv
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    manifest: dict[str, dict] = {}
    if MANIFEST.exists():
        manifest = json.loads(MANIFEST.read_text())

    used_urls: set[str] = {v["source_url"] for v in manifest.values() if "source_url" in v}
    ok = skipped = failed = 0
    failures: list[str] = []

    for spec in SPECS:
        slot = spec["slot"]
        dest = OUT_DIR / f"{slot}.jpg"

        if dest.exists() and not force:
            skipped += 1
            continue

        print(f"[{slot}] {spec['source']}: {spec['query']}")
        finder = wikimedia_search if spec["source"] == "wikimedia" else unsplash_search

        found = None
        # Nudge `pick` forward if we've already used that exact photo elsewhere.
        for attempt in range(4):
            cand = finder(spec["query"], spec["pick"] + attempt)
            if cand and cand["url"] not in used_urls:
                found = cand
                break
            time.sleep(0.3)

        # Fall back to Unsplash if Commons has nothing suitable.
        if not found and spec["source"] == "wikimedia":
            print("    · no Commons match, falling back to Unsplash")
            found = unsplash_search(spec["query"], spec["pick"])

        if not found:
            print("    ✗ FAILED")
            failed += 1
            failures.append(slot)
            continue

        try:
            blob = http_get(found["url"])
        except Exception as e:
            print(f"    ✗ download failed: {e}")
            failed += 1
            failures.append(slot)
            continue

        dest.write_bytes(blob)
        used_urls.add(found["url"])
        manifest[slot] = {
            "file": f"/images/{slot}.jpg",
            "depicts": spec["depicts"],
            "source": found["source"],
            "source_url": found["url"],
            "page_url": found["page"],
            "licence": found["licence"],
            "author": found["author"],
            "title": found["title"],
            "query": spec["query"],
            "bytes": len(blob),
        }
        print(f"    ✓ {len(blob) // 1024} KB · {found['licence']} · {found['author'][:40]}")
        ok += 1
        time.sleep(0.25)

    MANIFEST.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")

    print(f"\nfetched {ok} · skipped {skipped} · failed {failed}")
    if failures:
        print("failed slots: " + ", ".join(failures))
    attention = [k for k, v in manifest.items() if v["depicts"] == "property"]
    print(f"\n{len(attention)} images stand in for the property itself "
          f"and should be replaced with real photography before launch.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
