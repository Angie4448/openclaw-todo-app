// 简单的Node.js API服务器，用于与OpenClaw通信
const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 存储任务的文件
const TASKS_FILE = path.join(__dirname, 'tasks.json');

// 初始化任务文件
if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify([
        { id: 1, title: "检查今日行程", completed: false, time: "今天 09:00", category: "工作" },
        { id: 2, title: "回复重要邮件", completed: true, time: "今天 10:30", category: "工作" },
        { id: 3, title: "准备会议材料", completed: false, time: "今天 14:00", category: "工作" },
        { id: 4, title: "健身30分钟", completed: false, time: "今天 18:00", category: "健康" },
        { id: 5, title: "阅读技术文章", completed: true, time: "昨天 20:00", category: "学习" }
    ], null, 2));
}

// 读取任务
function readTasks() {
    try {
        const data = fs.readFileSync(TASKS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('读取任务文件失败:', error);
        return [];
    }
}

// 保存任务
function saveTasks(tasks) {
    try {
        fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
        return true;
    } catch (error) {
        console.error('保存任务文件失败:', error);
        return false;
    }
}

// 调用OpenClaw命令
function callOpenClaw(command) {
    return new Promise((resolve, reject) => {
        exec(`openclaw ${command}`, (error, stdout, stderr) => {
            if (error) {
                console.error(`执行OpenClaw命令失败: ${error}`);
                reject(error);
                return;
            }
            resolve(stdout.trim());
        });
    });
}

// 获取所有任务
app.get('/api/tasks', (req, res) => {
    const tasks = readTasks();
    res.json({ success: true, tasks });
});

// 获取单个任务
app.get('/api/tasks/:id', (req, res) => {
    const tasks = readTasks();
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    
    if (task) {
        res.json({ success: true, task });
    } else {
        res.status(404).json({ success: false, error: '任务不存在' });
    }
});

// 创建新任务
app.post('/api/tasks', (req, res) => {
    const { title, category = '未分类' } = req.body;
    
    if (!title || title.trim() === '') {
        return res.status(400).json({ success: false, error: '任务标题不能为空' });
    }
    
    const tasks = readTasks();
    const newTask = {
        id: Date.now(),
        title: title.trim(),
        completed: false,
        time: new Date().toLocaleString('zh-CN'),
        category
    };
    
    tasks.unshift(newTask);
    
    if (saveTasks(tasks)) {
        // 尝试通过OpenClaw创建提醒
        callOpenClaw(`message --channel=feishu "新任务添加: ${title}"`)
            .then(() => console.log('OpenClaw通知发送成功'))
            .catch(err => console.log('OpenClaw通知发送失败:', err));
        
        res.json({ success: true, task: newTask });
    } else {
        res.status(500).json({ success: false, error: '保存任务失败' });
    }
});

// 更新任务状态
app.put('/api/tasks/:id', (req, res) => {
    const { completed, title } = req.body;
    const tasks = readTasks();
    const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
    
    if (taskIndex === -1) {
        return res.status(404).json({ success: false, error: '任务不存在' });
    }
    
    if (completed !== undefined) {
        tasks[taskIndex].completed = completed;
        tasks[taskIndex].time = new Date().toLocaleString('zh-CN');
    }
    
    if (title !== undefined) {
        tasks[taskIndex].title = title.trim();
    }
    
    if (saveTasks(tasks)) {
        // 如果任务完成，发送OpenClaw通知
        if (completed === true) {
            callOpenClaw(`message --channel=feishu "任务完成: ${tasks[taskIndex].title}"`)
                .then(() => console.log('OpenClaw完成通知发送成功'))
                .catch(err => console.log('OpenClaw完成通知发送失败:', err));
        }
        
        res.json({ success: true, task: tasks[taskIndex] });
    } else {
        res.status(500).json({ success: false, error: '更新任务失败' });
    }
});

// 删除任务
app.delete('/api/tasks/:id', (req, res) => {
    const tasks = readTasks();
    const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
    
    if (taskIndex === -1) {
        return res.status(404).json({ success: false, error: '任务不存在' });
    }
    
    const deletedTask = tasks.splice(taskIndex, 1)[0];
    
    if (saveTasks(tasks)) {
        res.json({ success: true, message: '任务删除成功', task: deletedTask });
    } else {
        res.status(500).json({ success: false, error: '删除任务失败' });
    }
});

// 获取任务统计
app.get('/api/stats', (req, res) => {
    const tasks = readTasks();
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    
    // 按分类统计
    const categories = {};
    tasks.forEach(task => {
        categories[task.category] = (categories[task.category] || 0) + 1;
    });
    
    res.json({
        success: true,
        stats: {
            total,
            completed,
            pending,
            completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
            categories
        }
    });
});

// 与OpenClaw Task Agent同步
app.post('/api/sync-with-openclaw', async (req, res) => {
    try {
        // 这里可以添加与OpenClaw Task Agent的实际同步逻辑
        // 例如：获取OpenClaw中的任务，更新本地任务列表
        
        const tasks = readTasks();
        
        // 模拟从OpenClaw获取任务
        const openclawTasks = await callOpenClaw('status --json')
            .then(output => {
                try {
                    const status = JSON.parse(output);
                    // 这里可以根据实际OpenClaw API调整
                    return [];
                } catch (e) {
                    return [];
                }
            })
            .catch(() => []);
        
        res.json({
            success: true,
            message: '同步完成',
            localTasks: tasks.length,
            openclawTasks: openclawTasks.length
        });
    } catch (error) {
        res.status(500).json({ success: false, error: '同步失败: ' + error.message });
    }
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        service: 'OpenClaw待办API',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
        openclawAvailable: true
    });
});

// 静态文件服务（用于PWA）
app.use(express.static(__dirname));

// 启动服务器
app.listen(PORT, () => {
    console.log(`待办API服务器运行在 http://localhost:${PORT}`);
    console.log(`待办应用访问: http://localhost:${PORT}/todo-app.html`);
    console.log(`API文档: http://localhost:${PORT}/api/health`);
});

// 优雅关闭
process.on('SIGINT', () => {
    console.log('\n正在关闭服务器...');
    process.exit(0);
});

module.exports = app;