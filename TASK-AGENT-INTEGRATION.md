# 🔗 OpenClaw待办与Task Agent集成指南

## 🌐 你的应用地址：
- **主应用**：https://genuine-dusk-479443.netlify.app/todo-with-webhook.html
- **Webhook接收器**：https://genuine-dusk-479443.netlify.app/webhook-receiver.html
- **GitHub仓库**：https://github.com/Angie4448/openclaw-todo-app

## 🚀 集成步骤：

### 第一步：打开Webhook配置页面
1. 访问：https://genuine-dusk-479443.netlify.app/webhook-receiver.html
2. 复制显示的Webhook URL

### 第二步：在Task Agent中配置Webhook

#### 如果Task Agent有Webhook设置界面：
1. 进入Task Agent设置
2. 找到Webhook/集成设置
3. 添加新的Webhook：
   - **URL**：粘贴复制的Webhook URL
   - **Method**：POST
   - **Content-Type**：application/json
   - **事件**：选择"任务创建/更新"

#### 如果Task Agent使用配置文件：
```yaml
# 示例配置
webhooks:
  - name: "OpenClaw待办同步"
    url: "https://genuine-dusk-479443.netlify.app/webhook-receiver.html?id=你的WebhookID"
    events: ["task.created", "task.updated"]
    method: "POST"
    headers:
      Content-Type: "application/json"
```

### 第三步：测试Webhook连接
1. 在Webhook页面点击"发送测试Webhook"
2. 打开主应用：https://genuine-dusk-479443.netlify.app/todo-with-webhook.html
3. 点击"检查Webhook"按钮
4. 应该能看到测试任务

### 第四步：配置Task Agent发送数据

#### 数据格式要求：
```json
{
  "type": "task_update",
  "task": {
    "id": "unique_task_id_123",
    "title": "任务标题",
    "completed": false,
    "priority": "high|medium|low",
    "category": "工作|学习|生活",
    "dueDate": "2026-03-27",
    "description": "任务描述（可选）"
  }
}
```

#### 字段说明：
- **id**：唯一任务ID（字符串）
- **title**：任务标题（必填）
- **completed**：是否完成（布尔值）
- **priority**：优先级（high/medium/low）
- **category**：分类
- **dueDate**：截止日期（YYYY-MM-DD）
- **description**：详细描述（可选）

## 🔧 工作原理：

### 1. Webhook流程
```
Task Agent → Webhook URL → 本地存储 → 主应用显示
```

### 2. 同步机制
- 主应用每30秒自动检查Webhook数据
- 新任务自动添加到列表
- 任务状态变更实时显示
- 数据保存在浏览器本地存储

### 3. 数据存储
- **本地存储**：`localStorage`（浏览器）
- **Webhook数据**：临时存储，处理后被清除
- **同步状态**：记录最后同步时间

## 📱 使用说明：

### 主应用功能：
1. **查看任务**：显示所有任务（本地+Task Agent）
2. **添加任务**：手动添加本地任务
3. **标记完成**：点击复选框标记任务完成
4. **删除任务**：删除不需要的任务
5. **同步状态**：显示与Task Agent的连接状态

### Webhook页面功能：
1. **生成Webhook URL**：唯一的接收地址
2. **测试Webhook**：发送测试数据
3. **配置指南**：详细的集成说明

## 🛠️ 高级配置：

### 自定义Webhook ID
每个设备有唯一的Webhook ID，确保数据隔离。

### 多设备同步
如果需要多设备同步，需要在Task Agent中为每个设备配置不同的Webhook URL。

### 数据备份
应用数据保存在本地，可以导出为JSON文件备份。

## 🔍 故障排除：

### 问题1：收不到Webhook数据
**检查**：
1. Webhook URL是否正确
2. Task Agent是否成功发送请求
3. 浏览器控制台是否有错误

### 问题2：任务不显示
**检查**：
1. 数据格式是否正确
2. 是否点击了"检查Webhook"按钮
3. 本地存储是否已满

### 问题3：同步失败
**检查**：
1. 网络连接是否正常
2. Webhook页面是否能正常访问
3. Task Agent日志是否有错误

## 📞 支持：

### 测试链接：
- 测试Webhook：https://genuine-dusk-479443.netlify.app/webhook-receiver.html?action=receive
- 主应用：https://genuine-dusk-479443.netlify.app/todo-with-webhook.html

### 查看代码：
- GitHub：https://github.com/Angie4448/openclaw-todo-app

### 获取帮助：
如果遇到问题，请提供：
1. Task Agent的具体信息
2. 遇到的错误信息
3. 期望的同步方式

## 🎯 完成检查清单：
- [ ] 复制Webhook URL
- [ ] 在Task Agent中配置Webhook
- [ ] 测试Webhook连接
- [ ] 验证任务同步
- [ ] 添加到手机主屏幕

**现在请先配置Task Agent的Webhook，然后测试同步功能！**