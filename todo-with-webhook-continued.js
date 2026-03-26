// 继续todo-with-webhook.html的JavaScript部分

// 模拟发送到Task Agent
function simulateToTaskAgent(task) {
    console.log('模拟发送到Task Agent:', task);
    // 实际应该发送HTTP请求到Task Agent的API
    // fetch('https://your-task-agent-api/webhook', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //         type: 'task_update',
    //         task: task,
    //         source: 'web-app'
    //     })
    // });
}

function saveTasks() {
    localStorage.setItem('openclaw_tasks_sync', JSON.stringify(tasks));
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 12px 24px;
        border-radius: 20px;
        z-index: 1000;
        font-size: 14px;
        animation: fadeInOut 2s ease-in-out;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 2000);
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
        10% { opacity: 1; transform: translateX(-50%) translateY(0); }
        90% { opacity: 1; transform: translateX(-50%) translateY(0); }
        100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    }
`;
document.head.appendChild(style);

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 生成Webhook URL
    generateWebhookUrl();
    
    // 渲染任务
    renderTasks();
    
    // 设置自动同步（每30秒检查一次）
    setInterval(() => {
        if (isConnected) {
            manualSync();
        }
    }, 30000);
    
    // 回车添加任务
    document.getElementById('taskInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });
    
    // 检查URL参数（模拟Webhook接收）
    const urlParams = new URLSearchParams(window.location.search);
    const webhookId = urlParams.get('id');
    const action = urlParams.get('action');
    
    if (webhookId && action === 'sync') {
        // 模拟从Task Agent接收数据
        setTimeout(() => {
            manualSync();
            showToast('🔄 收到Task Agent同步请求');
        }, 1000);
    }
    
    // PWA支持
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('Service Worker注册成功:', registration.scope);
            })
            .catch(error => {
                console.log('Service Worker注册失败:', error);
            });
    }
});

// 导出函数供Webhook页面使用
window.simulateWebhook = simulateWebhook;
window.getTasks = () => tasks;
window.updateTasks = (newTasks) => {
    tasks = newTasks;
    saveTasks();
    renderTasks();
};