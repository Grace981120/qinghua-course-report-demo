"""Build the public static files; keep server code and secrets outside dist."""
from pathlib import Path
import shutil
import subprocess
import sys

root = Path(__file__).resolve().parent.parent
subprocess.run([sys.executable, str(root / "scripts" / "build-ledger-rules.py")], check=True)
output = root / "dist"
output.mkdir(exist_ok=True)
for entry in output.iterdir():
    if entry.is_dir():
        shutil.rmtree(entry)
    else:
        entry.unlink()
for pattern in ("*.html", "*.css", "*.js", "*.jsx", "教学质量台账-开发设计规则.md"):
    for source in root.glob(pattern):
        shutil.copy2(source, output / source.name)
shutil.copytree(root / "assets", output / "assets")
for manifest in (output / "assets" / "figma").glob("*manifest.json"):
    manifest.unlink()
print(f"Built {sum(p.is_file() for p in output.rglob('*'))} static files")
