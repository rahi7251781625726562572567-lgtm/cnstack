---
name: deploy
preamble-tier: 2
version: 1.0.0
description: 部署上线 - 国内云平台 CI/CD 自动化
allowed-tools:
  - Read
  - Grep
  - Glob
  - Bash
  - Write
  - AskUserQuestion
triggers:
  - 部署
  - 上线
  - 发布
  - CI/CD
  - 部署到
  - 发布上线
---

## 何时使用此技能

自动化部署流程，支持国内主流云平台：
- 阿里云（ECS/SAE/ACK）
- 腾讯云（CVM/TCB/EKS）
- 华为云（ECS/CCE）
- 火山引擎
- Vercel/Netlify（海外）

当用户提到"部署"、"上线"、"发布"时触发。

## 部署流程

### 第一步：环境检查
```bash
# 检查部署环境
echo "检查部署环境..."
node -v 2>/dev/null
npm -v 2>/dev/null
git status --short 2>/dev/null
docker --version 2>/dev/null
kubectl version --short 2>/dev/null || true
```

### 第二步：部署策略选择

根据项目类型推荐部署方案：

| 项目类型 | 推荐方案 | 说明 |
|---------|---------|------|
| 静态网站 | Vercel/Netlify | 零配置，自动 CI/CD |
| Next.js/Nuxt | Vercel | 边缘部署，自动优化 |
| Node.js API | 阿里云 SAE | 容器化，自动扩缩容 |
| Go/Python 服务 | 腾讯云 TCB | 函数计算，按量付费 |
| 微服务架构 | ACK/EKS | K8s 集群管理 |
| 小程序/uni-app | 云开发 | 一站式解决方案 |

### 第三步：生成部署配置

```yaml
# .github/workflows/deploy.yml 示例
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Aliyun
        uses: aliyun/action-ecs-deploy@v1
        with:
          access-key: ${{ secrets.ALICLOUD_ACCESS_KEY }}
          secret-key: ${{ secrets.ALICLOUD_SECRET_KEY }}
          region: 'cn-hangzhou'
          image: '{registry}/{image}'
```

### 第四步：国内云配置指南

#### 阿里云
```bash
# 安装 aliyun CLI
brew install aliyun-cli

# 配置
aliyun configure

# 部署到 SAE
aliyun sae create-application --app-id {id} --image {image}

# 查看部署状态
aliyun sae describe-application --app-id {id}
```

#### 腾讯云
```bash
# 安装 tencentclI
pip install tencentcloud-cli
tencentcloud configure

# 部署到 SCF（函数计算）
tencentcloud scf create-function --region ap-guangzhou
```

#### 华为云
```bash
# 安装 huaweicloud CLI
pip install huaweicloudsdkcore
huaweicloud configure
```

### 第五步：验证部署
```bash
# 检查服务状态
curl -I {deploy-url}

# 健康检查
curl {deploy-url}/health

# 性能测试
ab -n 100 -c 10 {deploy-url}
```

## 国内部署常见坑

| 问题 | 原因 | 解决方案 |
|------|------|---------|
| 域名备案 | 国内云要求备案 | 提前申请，或买海外服务器 |
| SSL 证书 | Let's Encrypt 国内访问慢 | 使用云厂商免费证书 |
| 时区问题 | 服务器时区默认 UTC | 设置为 Asia/Shanghai |
| 中文编码 | 输出中文乱码 | 设置 LANG=en_US.UTF-8 |
| 依赖下载 | npm/pip 国内速度慢 | 使用国内镜像源 |
| 数据库连接 | 国内云数据库内网地址 | 配置 VPC 内网访问 |

## 国内镜像源配置

```bash
# npm
npm config set registry https://registry.npmmirror.com

# pip
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn

# docker
# 配置 daocloud 或阿里云镜像加速
```

## 输出规范

- 所有输出使用中文
- 提供国内云厂商的具体配置步骤
- 包含国内镜像源配置
- 标注备案、SSL 等国内特有要求
