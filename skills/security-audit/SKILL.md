---
name: security-audit
preamble-tier: 2
version: 1.0.0
description: 安全审计 - OWASP Top 10 + 等保2.0合规检查
allowed-tools:
  - Read
  - Grep
  - Glob
  - Bash
  - Write
  - AskUserQuestion
triggers:
  - 安全审计
  - 安全检查
  - 渗透测试
  - 漏洞扫描
  - 合规检查
  - 等保
---

## 何时使用此技能

进行全面安全审计，覆盖：
- OWASP Top 10 漏洞
- 等保 2.0 合规要求
- 国内安全规范
- 代码安全扫描

在 /代码审查 之后使用，或当用户提到安全相关需求时。

## 审计范围

### OWASP Top 10 (2021)

| 排名 | 漏洞类型 | 中文名称 | 检查方法 |
|------|---------|---------|---------|
| 1 | A01:2021 – Broken Access Control | 失效的访问控制 | 检查权限验证逻辑 |
| 2 | A02:2021 – Cryptographic Failures | 加密算法失效 | 检查密钥管理、加密协议 |
| 3 | A03:2021 – Injection | 注入攻击 | 检查 SQL/命令注入 |
| 4 | A04:2021 – Insecure Design | 不安全的架构 | 检查设计模式 |
| 5 | A05:2021 – Security Misconfiguration | 安全配置错误 | 检查配置项 |
| 6 | A06:2021 – Vulnerable Components | 含已知漏洞的组件 | 扫描依赖 |
| 7 | A07:2021 – Authentication Failures | 认证失败 | 检查认证流程 |
| 8 | A08:2021 – Software/Data Integrity | 软件与数据完整性 | 检查签名验证 |
| 9 | A09:2021 – Security Logging Failures | 安全日志缺失 | 检查日志记录 |
| 10 | A10:2021 – SSRF | SSRF 攻击 | 检查 URL 请求 |

### 等保 2.0 合规检查

| 等级 | 要求 | 检查项 |
|------|------|--------|
| 二级 | 基本要求 | 身份鉴别、访问控制、安全审计、入侵防范、恶意代码防范 |
| 三级 | 增强要求 | 同上 + 通信安全、数据传输保护、数据完整性、数据保密性 |

## 审计流程

### 第一步：项目信息收集
```bash
# 检查技术栈
ls -la
cat package.json 2>/dev/null | head -30
cat requirements.txt 2>/dev/null | head -20
cat go.mod 2>/dev/null | head -20

# 检查敏感文件
find . -name ".env" -o -name "*.pem" -o -name "*.key" -o -name "id_rsa" 2>/dev/null | grep -v node_modules

# 检查配置中的硬编码密钥
grep -r "password\|secret\|api_key\|token" --include="*.js" --include="*.ts" --include="*.py" --include="*.go" . 2>/dev/null | grep -v node_modules | grep -v dist | grep -v build | head -20
```

### 第二步：依赖扫描
```bash
# npm 依赖安全扫描
npm audit 2>/dev/null || echo "npm audit 不可用"

# pip 依赖安全扫描
pip-audit 2>/dev/null || echo "pip-audit 不可用"

# Go 依赖安全扫描
go list -m all 2>/dev/null | xargs -I {} go vet {} 2>/dev/null || true
```

### 第三步：代码安全扫描

检查常见安全漏洞模式：

```bash
# SQL 注入风险
grep -rn "SELECT.*FROM.*WHERE" --include="*.js" --include="*.ts" --include="*.py" . 2>/dev/null | grep -v node_modules | grep -v "\${" | head -10

# 命令注入风险
grep -rn "exec\|spawn\|system\|eval" --include="*.js" --include="*.ts" --include="*.py" . 2>/dev/null | grep -v node_modules | head -10

# 硬编码密钥
grep -rn "password\s*=\s*['\"].*['\"]" --include="*.js" --include="*.ts" --include="*.py" . 2>/dev/null | grep -v node_modules | head -10

# 不安全的随机数
grep -rn "Math.random\|random()\|rand()" --include="*.js" --include="*.ts" --include="*.py" . 2>/dev/null | grep -v node_modules | head -10
```

### 第四步：配置检查

| 检查项 | 风险等级 | 检查方法 |
|--------|---------|---------|
| CORS 配置 | 高 | 检查 Access-Control-Allow-Origin |
| CSRF 保护 | 高 | 检查是否有 token 验证 |
| HTTP 安全头 | 中 | 检查 Strict-Transport-Security |
| 错误处理 | 中 | 检查是否泄露堆栈信息 |
| 日志安全 | 中 | 检查是否记录敏感信息 |
| 文件上传 | 高 | 检查文件类型/大小限制 |
| 会话管理 | 高 | 检查 Cookie 安全属性 |

## 漏洞报告格式

```markdown
# 安全审计报告

## 审计概览
- 审计时间：{日期}
- 审计范围：{项目}
- 发现漏洞：{N} 个（高危：{n}，中危：{n}，低危：{n}）

## 高危漏洞（必须修复）

### {漏洞名称}
- **位置**：{文件路径}
- **风险等级**：高危
- **漏洞类型**：OWASP A03:2021 - Injection
- **问题描述**：...
- **影响**：...
- **修复建议**：
\`\`\`
// 修复代码
\`\`\`
- **参考链接**：...

## 中危漏洞

### {漏洞名称}
...

## 低危漏洞

### {漏洞名称}
...

## 等保 2.0 合规检查
| 检查项 | 状态 | 说明 |
|--------|------|------|
| 身份鉴别 | ✅ 通过 | ... |
| 访问控制 | ⚠️ 部分通过 | ... |
| 安全审计 | ❌ 未通过 | ... |
| 入侵防范 | ⚠️ 部分通过 | ... |

## 修复优先级
1. 立即修复（高危）：...
2. 本周内修复（中危）：...
3. 后续优化（低危）：...
```

## 国内安全规范

| 规范 | 要求 | 适用场景 |
|------|------|---------|
| 等保 2.0 | 二级/三级认证 | 国内互联网服务 |
| 网络安全法 | 日志留存 ≥6个月 | 所有国内网站 |
| 个人信息保护法 | 用户数据加密存储 | 涉及个人信息 |
| 数据安全法 | 数据分类分级 | 重要数据处理 |

## 输出规范

- 所有报告使用中文
- 高危漏洞必须明确标注风险等级
- 给出可执行的修复建议
- 包含国内合规要求检查
