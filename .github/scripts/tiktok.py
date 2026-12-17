"""
Met à jour site/tiktok.json avec les dernières vidéos TikTok de @scrappy_dev.

Lancé par .github/workflows/tiktok.yml. Si TikTok ne répond pas, on ne touche à rien :
le site garde simplement les dernières vidéos connues.
"""
import json
import pathlib
import subprocess
import sys
from datetime import datetime, timezone

COMPTE = "scrappy_dev"
MAX = 2
FICHIER = pathlib.Path("site/tiktok.json")


def date_de(id_video: str) -> str:
    # Les 32 premiers bits d'un identifiant TikTok sont la date de publication.
    return datetime.fromtimestamp(int(id_video) >> 32, timezone.utc).strftime("%Y-%m-%d")


def dernieres_videos() -> list[str]:
    r = subprocess.run(
        ["yt-dlp", "--flat-playlist", "--playlist-end", "12", "--print", "id",
         f"https://www.tiktok.com/@{COMPTE}"],
        capture_output=True, text=True, timeout=300,
    )
    ids = {l.strip() for l in r.stdout.splitlines() if l.strip().isdigit()}
    if not ids:
        print("TikTok n'a rien renvoyé :", r.stderr.strip()[-800:], file=sys.stderr)
    # Une vidéo épinglée peut être en tête du profil : on trie par date (l'identifiant suffit).
    return sorted(ids, key=int, reverse=True)[:MAX]


def main() -> None:
    ids = dernieres_videos()
    if not ids:
        return
    nouveau = {"compte": COMPTE, "videos": [{"id": i, "date": date_de(i)} for i in ids]}
    ancien = json.loads(FICHIER.read_text(encoding="utf-8")) if FICHIER.exists() else {}
    if ancien.get("videos") == nouveau["videos"]:
        print("Rien de nouveau.")
        return
    FICHIER.write_text(json.dumps(nouveau, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Nouvelles vidéos :", ", ".join(ids))


if __name__ == "__main__":
    main()
