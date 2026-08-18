#!/usr/bin/env node
import { execSync } from 'child_process';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

const targetDir = process.argv[2] || join(homedir(), '.claude', 'skills', 'cnstack');
const projectRoot = process.cwd();

console.log('🚀 cnstack 安装中...');
console.log(`📁 安装到: ${targetDir}\n`);

// Ensure target directory exists
if (!existsSync(targetDir)) {
  mkdirSync(targetDir, { recursive: true });
}

// Check if CLAUDE.md exists and update it
const claudeMdPath = join(homedir(), '.claude', 'CLAUDE.md');
let claudeMdContent = '';
if (existsSync(claudeMdPath)) {
  claudeMdContent = require('fs').readFileSync(claudeMdPath, 'utf8');
}

const cnstackSection = `
## cnstack 技能
当用户要求产品规划、设计评审、代码审查、面试准备或文档生成时，使用 cnstack 技能。
可用技能：
- /办公时间 - 产品需求分析与设计
- /设计评审 - UI/UX 设计审查
- /代码审查 - 代码质量与安全审计
- /面试准备 - 国内大厂面试题库与模拟
- /技术文档 - 自动生成中文技术文档
- /部署上线 - CI/CD 流程自动化
- /安全审计 - OWASP + 等保2.0合规检查

使用示例：
- "帮我规划一个新功能" → 运行 /办公时间
- "review 这个 PR" → 运行 /代码审查
- "准备字节跳动的面试" → 运行 /面试准备
- "生成这个项目文档" → 运行 /技术文档
`;

if (!claudeMdContent.includes('cnstack')) {
  const newContent = claudeMdContent.trimEnd() + (claudeMdContent.endsWith('\n') ? '' : '\n') + cnstackSection + '\n';
  writeFileSync(claudeMdPath, newContent);
  console.log('✅ 已更新 CLAUDE.md');
} else {
  console.log('ℹ️  CLAUDE.md 已包含 cnstack 配置，跳过');
}

// Copy skills to target
const skillsSrc = join(projectRoot, 'skills');
const skillsDst = join(targetDir, 'skills');
if (existsSync(skillsSrc)) {
  execSync(`cp -r ${skillsSrc}/* ${targetDir}/ 2>/dev/null || true`, { stdio: 'inherit' });
}

console.log('\n🎉 cnstack 安装完成！');
console.log('\n下一步：');
console.log('1. 在项目中运行: claude');
console.log('2. 尝试: /办公时间 "我想做一个XX功能"');
console.log('3. 尝试: /面试准备 "准备阿里 P6 面试"');
