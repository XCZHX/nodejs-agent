# Agent API

基于 Model Context Protocol (MCP) 的 AI Agent 项目，使用智谱AI GLM 作为大语言模型后端。

## 技术栈

- **运行时**: Node.js (ES Modules)
- **Web框架**: Express
- **AI模型**: 智谱AI GLM
- **协议**: Model Context Protocol (MCP)
- **环境管理**: dotenv

## 已实现的组件

### 核心组件

| 组件 | 文件 | 描述 |
|------|------|------|
| **配置管理** | [config.js](config.js) | 使用dotenv管理环境变量，支持开发/生产环境切换 |
| **GLM API客户端** | [glm.js](glm.js) | 封装智谱AI API调用，支持自定义模型和消息 |
| **Agent核心** | [agent.js](agent.js) | 实现核心Agent逻辑，包括工具调用和AI交互 |
| **MCP客户端** | [mcpClient.js](mcpClient.js) | 使用MCP协议与外部工具服务通信 |
| **工具函数** | [tools.js](tools.js) | 提供辅助工具函数（如获取当前时间） |
| **Web服务器** | [index.js](index.js) | Express服务器，提供API端点 |

### MCP工具服务

| 组件 | 文件 | 描述 |
|------|------|------|
| **Python MCP服务** | [plus.py](../mcp-test/plus/plus.py) | 基于FastMCP框架的工具服务，提供加法运算 |

### API端点

- `POST /chat` - 与Agent对话

## 项目结构

```
node-agent/
├── config.js          # 配置管理
├── agent.js           # Agent核心逻辑
├── glm.js             # GLM API调用
├── mcpClient.js       # MCP客户端
├── tools.js           # 工具函数
├── index.js           # Express服务器入口
├── package.json       # 项目配置
└── .env.development   # 开发环境变量
```

## 快速开始

1. 安装依赖：
```bash
npm install
```

2. 配置环境变量（创建 `.env.development` 或 `.env.production`）：
```env
ZHIPUAI_API_KEY=your_api_key
ZHIPUAI_API_URL=your_api_url
```

3. 启动开发服务器：
```bash
node index.js
```

## 未来计划

### 功能增强

- [ ] **错误处理机制** - 完善异常处理和用户友好的错误提示
- [ ] **日志系统** - 结构化日志记录，支持多级别日志
- [ ] **会话管理** - 支持多轮对话和上下文记忆
- [ ] **流式输出** - 实现Server-Sent Events (SSE) 实时流式响应
- [ ] **缓存机制** - 减少重复API调用，优化性能
- [ ] **性能监控** - 添加请求耗时、API调用统计等指标

### 工具扩展

- [ ] **文件系统工具** - MCP工具：文件读写、目录操作
- [ ] **搜索工具** - MCP工具：网络搜索、站内搜索
- [ ] **代码执行工具** - MCP工具：代码运行、结果验证
- [ ] **数据库工具** - MCP工具：数据库查询操作

### 基础设施

- [ ] **认证授权** - API密钥管理、访问控制
- [ ] **单元测试** - Jest/Vitest 测试框架
- [ ] **Docker支持** - 容器化部署配置
- [ ] **CLI界面** - 命令行交互工具

### 高级功能

- [ ] **插件系统** - 动态加载MCP工具插件
- [ ] **多模型支持** - 支持切换不同的大语言模型
- [ ] **知识库集成** - 向量数据库支持，实现RAG
- [ ] **任务队列** - 异步任务处理系统

## 许可证

MIT