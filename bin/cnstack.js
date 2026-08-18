#!/usr/bin/env node
import { execSync } from 'child_process';
import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

const targetDir = join(homedir(), '.claude', 'skills', 'cnstack');

if (process.argv[2] === 'check') {
  const claudeMd = join(homedir(), '.claude', 'CLAUDE.md');
  if (existsSync(claudeMd)) {
    const content = readFileSync(claudeMd, 'utf8');
    if (content.includes('cnstack')) {
      console.log('✅ cnstack 已配置到 CLAUDE.md');
    } else {
      console.log('❌ cnstack 未配置到 CLAUDE.md');
      console.log('请运行: ./bin/setup.js');
      process.exit(1);
    }
  } else {
    console.log('❌ 未找到 CLAUDE.md');
    process.exit(1);
  }
  
  const skillsDir = join(targetDir, 'skills');
  if (existsSync(skillsDir)) {
    const skills = execSync(`ls ${skillsDir}`, { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
    console.log(`\n📦 已安装 ${skills.length} 个技能:`);
    skills.forEach(s => console.log(`  - ${s}`));
  } else {
    console.log('❌ skills 目录不存在');
    process.exit(1);
  }
  
  console.log('\n💡 开始使用: 在 Claude Code 中输入 /办公时间 或其他技能名');
} else if (process.argv[2] === 'help' || process.argv[2] === '--help' || process.argv[2] === '-h') {
  console.log(`
cnstack - 中文开发者 AI 编程助手

用法:
  cnstack check    检查安装状态
  cnstack help     显示此帮助

安装:
  git clone ... ~/.claude/skills/cnstack && ./setup
`);
} else {
  console.log('cnstack: 命令不存在');
  console.log('运行 cnstack help 查看可用命令');
  process.exit(1);
}
