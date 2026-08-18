#!/usr/bin/env node
import { execSync } from 'child_process';
import { existsSync, mkdirSync, writeFileSync, readFileSync, copyFileSync, readdirSync, statSync, rmdirSync, unlinkSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

const targetDir = process.argv[2] || join(homedir(), '.claude', 'skills', 'cnstack');
const projectRoot = process.cwd();

console.log('🚀 cnstack 安装中...');
console.log(`📁 安装到: ${targetDir}\n`);

// Clean up any stale directories (e.g. office-hours-v2 from previous runs)
const skillsSrcPath = join(projectRoot, 'skills');
if (existsSync(skillsSrcPath)) {
  const validDirs = readdirSync(skillsSrcPath);
  if (existsSync(targetDir)) {
    const installedSkills = join(targetDir, 'skills');
    if (existsSync(installedSkills)) {
      const installedDirs = readdirSync(installedSkills);
      for (const dir of installedDirs) {
        if (!validDirs.includes(dir)) {
          const dirPath = join(installedSkills, dir);
          if (statSync(dirPath).isDirectory()) {
            const rimraf = (p) => {
              if (existsSync(p)) {
                const stats = statSync(p);
                if (stats.isDirectory()) {
                  for (const file of readdirSync(p)) rimraf(join(p, file));
                  rmdirSync(p);
                } else {
                  unlinkSync(p);
                }
              }
            };
            rimraf(dirPath);
            console.log(`🗑️  已清理残留目录: ${dir}`);
          }
        }
      }
    }
  }
}

// Ensure target directory exists
if (!existsSync(targetDir)) {
  mkdirSync(targetDir, { recursive: true });
}

// Check if CLAUDE.md exists and update it
const claudeMdPath = join(homedir(), '.claude', 'CLAUDE.md');
let claudeMdContent = '';
if (existsSync(claudeMdPath)) {
  claudeMdContent = readFileSync(claudeMdPath, 'utf8');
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

// Copy skills to target using pure Node.js (no execSync needed)
const skillsSrc = join(projectRoot, 'skills');
const skillsDst = join(targetDir, 'skills');
if (existsSync(skillsSrc)) {
  mkdirSync(skillsDst, { recursive: true });
  const dirs = readdirSync(skillsSrc);
  for (const dir of dirs) {
    const srcDir = join(skillsSrc, dir);
    const dstDir = join(skillsDst, dir);
    mkdirSync(dstDir, { recursive: true });
    const files = readdirSync(srcDir);
    for (const file of files) {
      const srcFile = join(srcDir, file);
      const dstFile = join(dstDir, file);
      if (statSync(srcFile).isFile()) {
        copyFileSync(srcFile, dstFile);
      }
    }
  }
  console.log(`📦 已安装 ${dirs.length} 个技能到 ${skillsDst}`);
}

console.log('\n🎉 cnstack 安装完成！');
console.log('\n下一步：');
console.log('1. 在项目中运行: claude');
console.log('2. 尝试: /办公时间 "我想做一个XX功能"');
console.log('3. 尝试: /面试准备 "准备阿里 P6 面试"');
