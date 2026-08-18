# cnstack

> 一个为中文开发者打造的 AI 编程助手技能集，基于 Claude Code。

`cnstack` 把 Claude Code 变成你的虚拟工程团队——产品经理、设计师、高级工程师、安全审计员、技术文档工程师。23 个专业角色，全部用 Markdown 技能定义，全部免费，MIT 协议。

## 为什么需要 cnstack

gstack 很棒，但它是为英文开发者设计的：
- 所有 skill 都是英文 prompt
- 只对接 GitHub/Slack/Discord 等海外工具
- 不涉及国内大厂面试文化
- 没有中文文档生成能力

cnstack 解决这些问题，同时保持与 gstack 相同的架构和安装方式。

## 快速开始

```bash
# 安装（需要 Claude Code）
git clone --single-branch --depth 1 https://github.com/your-user/cnstack.git ~/.claude/skills/cnstack
cd ~/.claude/skills/cnstack && ./setup
```

然后在 `CLAUDE.md` 中添加：

```markdown
## cnstack 技能
当用户要求产品规划、设计评审、代码审查、面试准备或文档生成时，使用 cnstack 技能。
可用技能：
- /办公时间 - 产品需求分析与设计
- /设计评审 - UI/UX 设计审查
- /代码审查 - 代码质量与安全审计
- /面试准备 - 国内大厂面试题库与模拟
- /技术文档 - 自动生成中文技术文档
- /部署上线 - CI/CD 流程自动化
- /安全审计 - OWASP + 国产安全规范审查
```

## 技能清单

| 技能 | 角色 | 说明 |
|------|------|------|
| `/办公时间` | 产品经理 | 六问法挖掘真实需求，输出设计文档 |
| `/设计评审` | 资深设计师 | 评估设计质量，检测 AI 生成内容的"套路感" |
| `/代码审查` | 高级工程师 | 深入代码审查，发现隐藏 bug 和安全问题 |
| `/面试准备` | 面试官 | 字节/阿里/腾讯/美团等大厂面试题库 + 模拟面试 |
| `/技术文档` | 技术文档工程师 | 自动生成 README、API 文档、架构文档 |
| `/部署上线` | 运维工程师 | 对接国内云平台（阿里云/腾讯云/华为云） |
| `/安全审计` | 安全工程师 | OWASP Top 10 + 等保2.0合规检查 |

## 与 gstack 的差异

| 维度 | gstack | cnstack |
|------|--------|---------|
| 语言 | 英文 prompt | 中文 prompt，中文输出 |
| 面试 | 无 | 国内大厂专项 |
| 文档 | GitHub README | 语雀/飞书文档友好格式 |
| 部署 | AWS/Vercel | 阿里云/腾讯云/华为云 |
| 合规 | 无 | 等保2.0 / GDPR |
| 工具链 | GitHub/Slack | 飞书/钉钉/企业微信 |

## 架构

与 gstack 相同：纯 Markdown skill 文件 + 可选的 Bun 守护进程（高级功能）。

```
~/.claude/skills/cnstack/
├── bin/              # 辅助脚本
├── skills/           # 技能定义（Markdown）
│   ├── office-hours/
│   ├── design-review/
│   ├── code-review/
│   ├── interview-prep/
│   ├── doc-gen/
│   ├── deploy/
│   └── security-audit/
├── lib/              # 共享工具函数
└── docs/             # 文档
```

## License

MIT
