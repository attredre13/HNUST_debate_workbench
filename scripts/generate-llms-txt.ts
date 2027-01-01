import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * 生成 public/llms.txt 索引（M1 占位，M5 补全完整工具 Schema 导出）。
 */
const outDir = join(process.cwd(), 'public');
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, 'llms.txt'),
  `# HNUST Debate Workbench\n\n> 湖南科技大学校辩论队内部工作台（纯本地零服务器，GitHub 共享）\n\n- Docs: docs/PRODUCT_DESIGN.md, docs/UI_DESIGN_SYSTEM.md\n- MCP Entry: mcp/server.ts (M5)\n`,
  'utf-8',
);
console.log('[llms.txt] generated placeholder public/llms.txt');
