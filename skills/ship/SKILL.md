---
name: ship
preamble-tier: 2
version: 1.0.0
description: 发布上线 - 测试、PR、部署全流程
allowed-tools:
  - Read
  - Grep
  - Glob
  - Bash
  - Write
  - AskUserQuestion
triggers:
  - 发布
  - 上线
  - 部署
  - ship
  - 打tag
---

## 何时使用此技能

代码审查通过后，执行发布流程。

## 发布流程

### 1. 检查发布条件
```bash
# 检查测试状态
npm test 2>/dev/null || echo "测试脚本不可用"

# 检查代码覆盖率
cat coverage/lcov-report/index.html 2>/dev/null || echo "无覆盖率报告"

# 检查 git 状态
git status --short
git log --oneline -5
```

### 2. 创建发布 PR
- 分支命名：`release/v{version}`
- PR 描述包含：变更摘要、测试覆盖、回滚方案

### 3. 国内部署检查
| 检查项 | 说明 |
|--------|------|
| 环境变量 | 生产环境配置是否正确 |
| 域名备案 | 国内服务器是否已备案 |
| SSL 证书 | HTTPS 证书是否有效 |
| 数据库迁移 | 是否有未执行的迁移 |
| 缓存清理 | 是否需要清理 CDN/Redis 缓存 |

### 4. 发布后验证
- 健康检查接口
- 核心功能冒烟测试
- 错误监控确认

## 国内云平台发布模板

### 阿里云
```yaml
# .github/workflows/deploy-aliyun.yml
- name: Deploy to Aliyun
  uses: aliyun/ecs-action@v1
  with:
    region: cn-hangzhou
    image: ${REGISTRY}/${IMAGE}
```

### 腾讯云
```yaml
# .github/workflows/deploy-tencent.yml
- name: Deploy to Tencent Cloud
  uses: tencentcloudsdk/tencentcloud-cli-action@v1
  with:
    region: ap-guangzhou
```
