import json, subprocess, sys
from pathlib import Path
kit = Path("kit/skills/creative-aldi-horror-animation")
sys.path.insert(0, str(kit / "scripts"))
import render as r
proj = Path("proyek").resolve()
P = json.loads((proj / "proyek.json").read_text())
total = round(P["durasi"] * P.get("fps", 30))
idx, n = int(sys.argv[1]), int(sys.argv[2])
per = -(-total // n)
frames = list(range(idx * per, min(total, (idx + 1) * per)))
print("chunk", idx, frames[0], frames[-1], "total", total, flush=True)
r.frames(proj, frames, Path("frames"), proses=4)
print("frames done", len(list(Path('frames').glob('*.jpg'))), flush=True)
# encode segment supaya artifact kecil (frame jpg mentah ratusan MB per chunk)
subprocess.run(["ffmpeg","-y","-v","error","-framerate","30","-start_number",str(frames[0]),
  "-i","frames/%05d.jpg","-frames:v",str(len(frames)),
  "-vf","scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
  "-c:v","libx264","-preset","medium","-crf","17","-maxrate","20M","-bufsize","30M",
  "-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709",
  "-g","30","-movflags","+faststart",f"seg-{idx:02d}.mp4"],check=True)
print("segment done", Path(f"seg-{idx:02d}.mp4").stat().st_size)
