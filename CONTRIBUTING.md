# 贡献指南

欢迎贡献 cnstack！

## 添加新技能

1. 在 `skills/` 目录下创建新目录
2. 创建 `SKILL.md` 文件，使用以下模板：

```markdown
---
name: skill-name
preamble-tier: 2
version: 1.0.0
description: 技能描述
allowed-tools:
  - Read
  - Grep
  - Bash
  - AskUserQuestion
triggers:
  - 触发词 1
  - 触发词 2
---

## 何时使用此技能
...

## 执行流程
...

## 输出规范
...
```

3. 更新 `CLAUDE.md` 添加新技能说明
4. 更新 `README.md` 添加技能列表

## 贡献流程

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-skill`)
3. 提交更改 (`git commit -m 'Add amazing skill'`)
4. 推送到分支 (`git push origin feature/amazing-skill`)
5. 创建 Pull Request

## 代码规范

- 所有文档使用中文
- 代码示例保持原有语言
- 遵循现有技能的结构和格式
- 保持 Markdown 表格的完整性

## License

MIT
