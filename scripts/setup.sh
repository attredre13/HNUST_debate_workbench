#!/usr/bin/env bash
set -euo pipefail

# HNUST Debate Workbench 一键环境初始化脚本（可重复执行）
if ! command -v node >/dev/null 2>&1; then
  echo "请先安装 Node.js >= 22"
  exit 1
fi
if ! command -v pnpm >/dev/null 2>&1; then
  echo "正在通过 corepack 启用 pnpm..."
  corepack enable && corepack prepare pnpm@latest --activate
fi

if [ -f pnpm-lock.yaml ]; then
  pnpm install --frozen-lockfile || pnpm install
else
  pnpm install
fi

mkdir -p data/workspace
echo "环境就绪！可运行 pnpm dev 启动预览，或运行 pnpm gate 执行全套校验。"
