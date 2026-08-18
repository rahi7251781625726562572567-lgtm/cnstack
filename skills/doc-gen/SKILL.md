---
name: doc-gen
preamble-tier: 2
version: 1.0.0
description: 技术文档生成 - 自动生成中文 README、API 文档、架构文档
allowed-tools:
  - Read
  - Grep
  - Glob
  - Bash
  - Write
  - Edit
  - AskUserQuestion
triggers:
  - 生成文档
  - 写 README
  - API 文档
  - 架构文档
  - 技术文档
  - 生成文档
---

## 何时使用此技能

自动生成中文技术文档，支持多种格式：
- README.md（项目介绍）
- API 文档（接口说明）
- 架构文档（系统设计）
- 部署文档（运维手册）
- CHANGELOG（更新日志）

在 /办公时间 之后使用，当项目需要文档时。

## 文档类型

### 1. README.md

```markdown
# {项目名称}

{一句话介绍，不超过 20 字}

## 特性
- 特性 1
- 特性 2
- 特性 3

## 快速开始
\`\`\`bash
# 安装
npm install {package}

# 使用
{代码示例}
\`\`\`

## 文档
- [API 文档](./docs/api.md)
- [架构设计](./docs/architecture.md)
- [部署指南](./docs/deployment.md)

## 贡献
[贡献指南](./CONTRIBUTING.md)

## License
MIT
```

### 2. API 文档

支持从代码自动提取：
- REST API（Express/Koa/NestJS）
- GraphQL Schema
- gRPC 定义
- 内部工具函数

输出格式：
```markdown
# API 文档

## {接口名称}

{接口描述}

### 请求
- **URL**: \`{path}\`
- **Method**: {GET/POST/PUT/DELETE}
- **Content-Type**: application/json

#### 请求参数
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| ... | ... | ... | ... |

#### 请求示例
\`\`\`json
{
  ...
}
\`\`\`

### 响应
#### 响应结构
| 字段名 | 类型 | 说明 |
|--------|------|------|
| ... | ... | ... |

#### 响应示例
\`\`\`json
{
  "code": 200,
  "data": {
    ...
  },
  "message": "成功"
}
\`\`\`

### 错误码
| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 参数错误 |
| 401 | 未授权 |
| 500 | 服务器错误 |
```

### 3. 架构文档

```markdown
# 架构设计文档

## 系统架构
{架构图，使用 ASCII 或 Mermaid}

## 技术选型
| 层级 | 技术 | 选型理由 |
|------|------|---------|
| 前端 | React/Vue | ... |
| 后端 | Node.js/Go | ... |
| 数据库 | MySQL/Redis | ... |

## 模块设计
### {模块名称}
- 职责：
- 依赖：
- 接口：

## 数据模型
### {表名/集合}
| 字段 | 类型 | 说明 |
|------|------|------|

## 部署架构
{部署图}
```

### 4. 部署文档

```markdown
# 部署文档

## 环境要求
- Node.js >= 18
- MySQL >= 8.0
- Redis >= 6.0

## 本地开发
\`\`\`bash
# 1. 克隆仓库
git clone {url}

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env
# 编辑 .env 填入配置

# 4. 初始化数据库
npm run db:migrate

# 5. 启动服务
npm run dev
\`\`\`

## 生产部署
### 阿里云
- ECS 配置建议
- RDS 配置
- OSS 存储
- SLB 配置

### 腾讯云
- CVM 配置建议
- CloudDB 配置
- COS 存储
- CLB 配置

### Docker 部署
\`\`\`bash
docker-compose up -d
\`\`\`

## 监控告警
- 指标：QPS、延迟、错误率
- 告警阈值：...
- 通知方式：钉钉/企业微信/飞书
```

## 文档生成流程

### 第一步：扫描项目结构
```bash
# 获取项目技术栈
ls -la
cat package.json 2>/dev/null | head -30
cat requirements.txt 2>/dev/null | head -20
find . -name "*.ts" -o -name "*.js" -o -name "*.py" -o -name "*.go" 2>/dev/null | head -20
```

### 第二步：提取关键信息
- 项目名称、描述
- 依赖清单
- 入口文件
- 配置文件
- 测试文件

### 第三步：生成文档
根据扫描结果，选择合适的文档模板进行生成。

### 第四步：用户确认
生成后询问用户：
- 文档是否符合预期
- 需要补充哪些内容
- 是否需要调整格式

## 输出规范

- 所有文档使用中文
- 代码示例标注语言类型
- 表格使用 Markdown 标准格式
- 保持与语雀/飞书兼容的格式
- 自动生成目录结构
