import json, shutil, subprocess, sys
from pathlib import Path
fmt = sys.argv[1]  # long | short
kit = Path("kit/skills/creative-aldi-horror-animation")
subprocess.run([sys.executable, str(kit/"scripts/horor.py"), "new", "proyek"], check=True)
for f in ["warung-core.js","lines.js","sfx.json"]:
    shutil.copy(f, "proyek/")
shutil.copy(f"scene-{fmt}.js", "proyek/scene.js")
subprocess.run([sys.executable, str(kit/"scripts/horor.py"), "suara", "proyek", "suara.mp3",
                "--naskah", "naskah.txt"], check=True)
p = Path("proyek/proyek.json"); P = json.loads(p.read_text())
P["lebar"], P["tinggi"] = (1920,1080) if fmt=="long" else (1080,1920)
P["subtitle"] = {"pakai": False}          # subtitle digambar scene (label pemeran, dua format)
P["vinyet"] = 0 if fmt=="long" else 0.3   # tone terang; vinyet engine portrait, jangan distretch di long
p.write_text(json.dumps(P, indent=1))
print("proyek", fmt, P["lebar"], P["tinggi"], "durasi", P["durasi"])
