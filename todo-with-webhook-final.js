// 完成todo-with-webhook-complete.html的JavaScript

function deleteTask(taskId) {
    if (confirm('确定要删除这个任务吗？')) {
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        if (taskIndex >= 0) {
            tasks.splice(taskIndex, 1);
            saveTasks();
            renderTasks();
            showToast('🗑️ 任务已删除');
        }
    }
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

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 设置Webhook URL
    const webhookId = getWebhookId();
    const webhookUrl = `https://genuine-dusk-479443.netlify.app/webhook-receiver.html?id=${webhookId}`;
    document.getElementById('webhookUrl').textContent = webhookUrl;
    
    // 渲染任务
    renderTasks();
    
    // 显示最后同步时间
    if (lastSyncTime) {
        const lastSync = new Date(lastSyncTime);
        document.getElementById('statusDetail').textContent = `最后同步: ${lastSync.toLocaleString()}`;
    }
    
    // 设置自动检查Webhook（每30秒）
    setInterval(checkWebhook, 30000);
    
    // 回车添加任务
    document.getElementById('taskInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });
    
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
    
    // 页面加载时自动检查一次Webhook
    setTimeout(checkWebhook, 2000);
});

// 导出函数供Webhook页面使用
window.processWebhookData = processWebhookData;
window.getTasks = () => tasks;