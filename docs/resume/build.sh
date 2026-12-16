#!/usr/bin/env bash
# Renders docs/resume/resume.html to PDF with headless Chromium in Docker (nothing installed on the host),
# then copies it to the site download and docs/resume.pdf.
set -euo pipefail
cd "$(dirname "$0")/../.."
docker build -q -t resume-pdf - >/dev/null <<'DOCKERFILE'
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends chromium fonts-liberation && rm -rf /var/lib/apt/lists/*
DOCKERFILE
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/w -w /w resume-pdf \
  chromium --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=public/Sreyeesh_Garimella_DevOps_Infrastructure_Engineer_Resume.pdf docs/resume/resume.html
cp public/Sreyeesh_Garimella_DevOps_Infrastructure_Engineer_Resume.pdf docs/resume.pdf
echo "Built public/Sreyeesh_Garimella_DevOps_Infrastructure_Engineer_Resume.pdf and docs/resume.pdf"
