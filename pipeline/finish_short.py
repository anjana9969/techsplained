"""Loudness-normalise the mix and mux it with the rendered video: python3 finish_short.py <id> <renderdir> <out.mp4>"""
import os, subprocess, sys
SID, RD, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
SD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "shorts", SID)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{SD}/mix_pre.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", f"{SD}/mix_final.wav"], check=True)
tmp = OUT.replace(".mp4", ".tmp.mp4")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{RD}/video_noaudio.mp4", "-i", f"{SD}/mix_final.wav", "-map", "0:v", "-map", "1:a",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", tmp], check=True)
os.replace(tmp, OUT)
print("wrote", OUT)
