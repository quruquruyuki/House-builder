#!/bin/sh
# app.js などを1つにまとめ、古いSafari（iPadOS 13以降）でも動く形に変換する。
# app.js / consts.js / view3d.js を変えたら、必ずこれを実行してから公開する。
cd "$(dirname "$0")" && npx -y esbuild@0.24.0 app.js --bundle --format=iife --target=safari13 --external:https://* --outfile=app.bundle.js --log-level=warning
