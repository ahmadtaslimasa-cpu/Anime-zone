#!/usr/bin/env python3
"""Cache anime cover thumbnails locally for Anime Zone.
Sources: MyAnimeList catalogue images, resolved via the Jikan API.
Copyright remains with each anime's respective rights holders.
"""
import json, re, time, urllib.parse, urllib.request
from pathlib import Path
POSTERS = {
  "a-silent-voice": "A Silent Voice",
  "anohana": "Anohana",
  "astra-lost-in-space": "Kanata no Astra",
  "attack-on-titan": "Shingeki no Kyojin",
  "bleach": "Bleach",
  "blue-lock": "Blue Lock",
  "cowboy-bebop": "Cowboy Bebop",
  "demon-slayer": "Kimetsu no Yaiba",
  "dr-stone": "Dr. Stone",
  "frieren-beyond-journey-s-end": "Sousou no Frieren",
  "fruits-basket": "Fruits Basket 2019",
  "fullmetal-alchemist-brotherhood": "Fullmetal Alchemist Brotherhood",
  "gintama": "Gintama",
  "haikyu": "Haikyuu",
  "horimiya": "Horimiya",
  "hunter-x-hunter": "Hunter x Hunter 2011",
  "jojo-s-bizarre-adventure": "JoJo no Kimyou na Bouken",
  "jujutsu-kaisen": "Jujutsu Kaisen",
  "kaguya-sama-love-is-war": "Kaguya-sama wa Kokurasetai",
  "kuroko-s-basketball": "Kuroko no Basket",
  "magi-the-labyrinth-of-magic": "Magi The Labyrinth of Magic",
  "march-comes-in-like-a-lion": "3-gatsu no Lion",
  "mushoku-tensei": "Mushoku Tensei",
  "my-love-story": "Ore Monogatari",
  "naruto": "Naruto",
  "nichijou": "Nichijou",
  "one-piece": "One Piece",
  "psycho-pass": "Psycho-Pass",
  "re-zero": "Re Zero kara Hajimeru Isekai Seikatsu",
  "run-with-the-wind": "Kaze ga Tsuyoku Fuiteiru",
  "slam-dunk": "Slam Dunk",
  "solo-leveling": "Solo Leveling",
  "spy-x-family": "Spy x Family",
  "steins-gate": "Steins Gate",
  "that-time-i-got-reincarnated-as-a-slime": "Tensei shitara Slime Datta Ken",
  "the-dangers-in-my-heart": "Boku no Kokoro no Yabai Yatsu",
  "the-disastrous-life-of-saiki-k": "Saiki Kusuo no Psi-nan",
  "toradora": "Toradora",
  "violet-evergarden": "Violet Evergarden",
  "your-lie-in-april": "Shigatsu wa Kimi no Uso"
}
OUT = Path("assets/posters")
OUT.mkdir(parents=True, exist_ok=True)
HEADERS = {"User-Agent": "AnimeZonePosterCache/1.0"}

def get(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as response:
        return response.read()

def norm(s):
    return re.sub(r"[^a-z0-9]+", "", (s or "").lower())

def main():
    failed = []
    for slug, query in POSTERS.items():
        dest = OUT / (slug + ".jpg")
        try:
            api = "https://api.jikan.moe/v4/anime?q=" + urllib.parse.quote(query) + "&limit=8&sfw=true"
            data = json.loads(get(api)).get("data", [])
            if not data:
                raise RuntimeError("No matching anime found")
            wanted = norm(query)
            def score(item):
                names = [item.get("title"), item.get("title_english"), item.get("title_japanese")]
                values = [norm(x) for x in names if x]
                return max((1.0 if wanted == v else 0.0) + len(set(wanted) & set(v)) / max(1, len(set(wanted))) for v in values) if values else 0
            item = max(data, key=score)
            jpg = item.get("images", {}).get("jpg", {})
            image_url = jpg.get("large_image_url") or jpg.get("image_url")
            if not image_url:
                raise RuntimeError("No poster URL")
            time.sleep(0.5)
            image = get(image_url)
            if not image.startswith(bytes.fromhex("ffd8ff")):
                raise RuntimeError("Image response is not JPEG")
            dest.write_bytes(image)
            print("Downloaded", dest, len(image), "bytes")
            time.sleep(0.5)
        except Exception as exc:
            failed.append((slug, str(exc)))
            print("FAILED", slug, exc)
            time.sleep(1)
    if failed:
        print("Unresolved posters:", failed)
        raise SystemExit(1)
    print("All", len(POSTERS), "posters cached locally.")

if __name__ == "__main__":
    main()
