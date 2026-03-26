# OpenClaw待办清单应用

一个与OpenClaw Task Agent同步的PWA待办清单应用，可以添加到iOS桌面作为快捷方式。

## 功能特点

- 📱 **PWA支持**：可以添加到iOS桌面，像原生应用一样使用
- 🔄 **与OpenClaw同步**：与你的OpenClaw Task Agent连接
- ✅ **任务管理**：添加、完成、编辑、删除任务
- 📊 **统计信息**：实时显示任务完成情况
- 🎨 **现代化UI**：响应式设计，支持深色模式
- 🔔 **通知提醒**：通过OpenClaw发送任务提醒

## 安装步骤

### 1. 安装依赖
```bash
cd /Users/yintang/.openclaw/workspace
npm install
```

### 2. 启动API服务器
```bash
npm start
```
服务器将在 http://localhost:3000 启动

### 3. 访问应用
在浏览器中打开：http://localhost:3000/todo-app.html

### 4. 添加到iOS桌面
1. 在Safari中打开应用
2. 点击分享按钮（底部中间的箭头）
3. 选择"添加到主屏幕"
4. 点击"添加"

## 配置OpenClaw集成

### 方法一：通过飞书消息
应用会自动通过OpenClaw发送飞书消息：
- 添加新任务时通知
- 完成任务时通知

### 方法二：直接API调用（需要开发）
如需更深度集成，可以修改 `todo-api.js` 中的 `callOpenClaw` 函数，调用实际的OpenClaw API。

## API接口

### 获取所有任务
```
GET /api/tasks
```

### 创建新任务
```
POST /api/tasks
Content-Type: application/json

{
  "title": "任务标题",
  "category": "工作"
}
```

### 更新任务状态
```
PUT /api/tasks/:id
Content-Type: application/json

{
  "completed": true
}
```

### 删除任务
```
DELETE /api/tasks/:id
```

### 获取统计信息
```
GET /api/stats
```

### 健康检查
```
GET /api/health
```

## 文件结构

```
workspace/
├── todo-app.html          # PWA前端应用
├── todo-api.js           # API服务器
├── package.json          # 依赖配置
├── tasks.json           # 任务数据存储
└── README.md            # 说明文档
```

## 自定义配置

### 修改端口
编辑 `todo-api.js` 中的 `PORT` 变量：
```javascript
const PORT = 3000; // 改为你想要的端口
```

### 修改任务分类
在 `todo-api.js` 中修改默认任务数据。

### 添加更多OpenClaw集成
在 `callOpenClaw` 函数中添加更多OpenClaw命令调用。

## 故障排除

### 1. 端口被占用
```bash
# 查找占用端口的进程
lsof -i :3000
# 杀死进程
kill -9 <PID>
```

### 2. 依赖安装失败
```bash
# 清除缓存重试
npm cache clean --force
npm install
```

### 3. OpenClaw命令不可用
确保OpenClaw已正确安装并配置：
```bash
openclaw status
```

### 4. iOS无法添加到桌面
- 确保使用Safari浏览器
- 检查网络连接
- 尝试重启Safari

## 后续开发建议

### 1. 真正的OpenClaw集成
- 使用OpenClaw的Webhook或API
- 与Task Agent深度同步
- 支持自然语言添加任务

### 2. 高级功能
- 任务优先级
- 截止日期提醒
- 重复任务
- 任务分类和标签
- 数据备份和同步

### 3. 移动端优化
- 离线支持
- 推送通知
- 手势操作
- 本地存储

## 许可证

MIT License

## 支持

如有问题，请联系OpenClaw助手或在OpenClaw社区讨论。