#!/usr/bin/env bash
# One-time setup in a fresh cloud session. Safe to run again.
set -e
cd "$(dirname "$0")/.."
python3 -c "import kokoro_onnx, soundfile, scipy, playwright, PIL" 2>/dev/null || pip install --break-system-packages -q kokoro-onnx==0.6.1 onnxruntime soundfile numpy scipy playwright pillow
mkdir -p pipeline/models pipeline/tts
[ -s pipeline/models/kokoro-v1.0.onnx ] || curl -sSL -o pipeline/models/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
[ -s pipeline/models/voices-v1.0.bin ] || curl -sSL -o pipeline/models/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
if [ ! -x /usr/bin/google-chrome ]; then python3 -m playwright install chromium; fi
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
fc-list | grep -qi "Noto Color Emoji" || echo "WARNING: Noto Color Emoji font missing; emoji will look different"
git config user.name >/dev/null || git config user.name "Techsplained bot"
git config user.email >/dev/null || git config user.email "bot@techsplained.invalid"
echo "setup ok"
