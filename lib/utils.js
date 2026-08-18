/**
 * cnstack 共享工具函数
 */

/**
 * 获取当前日期字符串（yyyy-mm-dd）
 */
export function getDateString() {
  return new Date().toISOString().split('T')[0];
}

/**
 * 获取时间字符串（HH:MM:SS）
 */
export function getTimeString() {
  return new Date().toLocaleTimeString('zh-CN', { hour12: false });
}

/**
 * 格式化文件大小
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * 安全检查：检测敏感信息
 */
export function scanForSecrets(content) {
  const patterns = [
    /password\s*[:=]\s*['"][^'"]+['"]/gi,
    /api[_-]?key\s*[:=]\s*['"][^'"]+['"]/gi,
    /secret\s*[:=]\s*['"][^'"]+['"]/gi,
    /token\s*[:=]\s*['"][^'"]+['"]/gi,
    /access[_-]?key\s*[:=]\s*['"][^'"]+['"]/gi,
  ];
  
  const findings = [];
  for (const pattern of patterns) {
    const matches = content.match(pattern);
    if (matches) {
      findings.push(...matches);
    }
  }
  return findings;
}

/**
 * 检查是否为国内云服务商
 */
export function isDomesticCloud(provider) {
  const domestic = ['alibaba', 'aliyun', 'tencent', 'huawei', 'volcengine', 'jdcloud'];
  return domestic.some(d => provider.toLowerCase().includes(d));
}

/**
 * 获取国内镜像源配置
 */
export function getMirrorConfig(lang) {
  const mirrors = {
    npm: 'https://registry.npmmirror.com',
    pip: 'https://pypi.tuna.tsinghua.edu.cn',
    docker: 'https://registry.docker-cn.com',
    go: 'https://goproxy.cn',
    pypi: 'https://pypi.tuna.tsinghua.edu.cn',
  };
  return mirrors[lang] || null;
}

/**
 * 生成面试题目
 */
export function generateInterviewQuestion(company, role, difficulty) {
  const questions = {
    字节跳动: {
      后端: [
        '设计一个短链接生成服务',
        '如何实现一个分布式锁',
        '数据库主从延迟怎么处理',
      ],
      前端: [
        'React 虚拟 DOM 原理',
        'Vue3 响应式实现',
        '前端性能优化实践',
      ],
      算法: [
        'LeetCode 200. 岛屿数量',
        'LeetCode 322. 零钱兑换',
        'LeetCode 437. 路径总和 III',
      ],
    },
    阿里巴巴: {
      后端: [
        'Java 虚拟机调优经验',
        'MySQL 索引优化',
        'Redis 缓存穿透/击穿/雪崩',
      ],
      算法: [
        'LeetCode 146. LRU 缓存',
        'LeetCode 23. 合并 K 个升序链表',
        'LeetCode 42. 接雨水',
      ],
    },
    腾讯: {
      后端: [
        'TCP/IP 协议栈',
        'C++ 智能指针',
        '游戏服务器架构',
      ],
      算法: [
        'LeetCode 56. 合并区间',
        'LeetCode 124. 二叉树中的最大路径和',
        'LeetCode 33. 搜索旋转排序数组',
      ],
    },
  };
  
  const companyQuestions = questions[company] || questions['字节跳动'];
  const roleQuestions = companyQuestions[role] || companyQuestions['算法'];
  return roleQuestions[Math.floor(Math.random() * roleQuestions.length)];
}

/**
 * 生成面试评估反馈
 */
export function generateInterviewFeedback(performance, score) {
  if (score >= 90) {
    return '表现优秀！建议挑战更高难度的题目，准备系统设计方向。';
  } else if (score >= 70) {
    return '表现良好！建议加强薄弱环节的练习，重点复习高频考点。';
  } else if (score >= 50) {
    return '表现一般！建议系统性地复习基础知识，多做练习题。';
  } else {
    return '需要加强！建议从基础算法题开始，逐步建立信心。';
  }
}
