// 完成todo-universal.html的JavaScript

                    helpContent = `
                        <h3>🔗 Webhook配置</h3>
                        <p><strong>Webhook URL：</strong></p>
                        <div style="background:var(--bg); padding:10px; border-radius:6px; margin:10px 0;">
                            <code>https://genuine-dusk-479443.netlify.app/webhook-receiver.html</code>
                        </div>
                        
                        <p><strong>在Task Agent中发送：</strong></p>
                        <div style="background:var(--bg); padding:10px; border-radius:6px; margin:10px 0;">
                            <code>配置Webhook: https://genuine-dusk-479443.netlify.app/webhook-receiver.html</code>
                        </div>
                        
                        <p><strong>测试：</strong></p>
                        <p>访问 <a href="https://genuine-dusk-479443.netlify.app/webhook-receiver.html" target="_blank">Webhook测试页面</a></p>
                    `;
                    break;
                    
                case 'url':
                    helpContent = `
                        <h3>🔗 URL参数方式</h3>
                        <p><strong>URL格式：</strong></p>
                        <div style="background:var(--bg); padding:10px; border-radius:6px; margin:10px 0;">
                            <code>https://genuine-dusk-479443.netlify.app/task-agent-api.html?action=add&task=任务内容</code>
                        </div>
                        
                        <p><strong>在Task Agent中发送链接：</strong></p>
                        <div style="background:var(--bg); padding:10px; border-radius:6px; margin:10px 0;">
                            <code>添加任务: [任务内容](https://genuine-dusk-479443.netlify.app/task-agent-api.html?action=add&task=任务内容)</code>
                        </div>
                        
                        <p><strong>简单示例：</strong></p>
                        <p><a href="https://genuine-dusk-479443.netlify.app/task-agent-api.html?action=add&task=测试任务" target="_blank">
                            点击添加测试任务
                        </a></p>
                    `;
                    break;
                    
                case 'manual':
                    helpContent = `
                        <h3>✋ 手动同步</h3>
                        <p><strong>用于测试和演示：</strong></p>
                        <p>点击"立即同步"按钮添加测试任务</p>
                        <p>或者手动添加任务进行测试</p>
                    `;
                    break;
            }
            
            instructions.innerHTML = helpContent + `
                <button onclick="location.reload()" style="margin-top:10px; padding:8px 16px; background:var(--primary); color:white; border:none; border-radius:6px;">
                    返回
                </button>
            `;
        }
        
        // 任务管理函数
        function renderTasks() {
            const container = document.getElementById('taskList');
            
            if (tasks.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div>📋</div>
                        <h3>暂无任务</h3>
                        <p>添加任务或同步Task Agent数据</p>
                    </div>
                `;
                return;
            }
            
            // 按时间排序（最新的在前）
            const sortedTasks = [...tasks].sort((a, b) => {
                const timeA = a.created || a.time || '';
                const timeB = b.created || b.time || '';
                return timeB.localeCompare(timeA);
            });
            
            container.innerHTML = sortedTasks.map(task => `
                <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                    <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="toggleTask('${task.id}')">
                        ${task.completed ? '✓' : ''}
                    </div>
                    <div class="task-content">
                        <div class="task-title">${escapeHtml(task.task || task.title)}</div>
                        <div class="task-meta">
                            ${task.category || '未分类'} • ${task.time || '未知时间'}
                            ${task.source ? `<span class="task-source">${task.source}</span>` : ''}
                        </div>
                    </div>
                    <button onclick="event.stopPropagation(); deleteTask('${task.id}')" style="background:none; border:none; color:var(--danger); padding:5px;">
                        🗑️
                    </button>
                </div>
            `).join('');
        }
        
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
        
        function addTask() {
            const input = document.getElementById('taskInput');
            const title = input.value.trim();
            
            if (!title) {
                showToast('请输入任务内容');
                return;
            }
            
            const newTask = {
                id: 'local_' + Date.now(),
                task: title,
                completed: false,
                time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
                source: 'local',
                category: '自定义',
                created: new Date().toISOString()
            };
            
            tasks.unshift(newTask);
            input.value = '';
            saveTasks();
            renderTasks();
            
            showToast('✅ 任务添加成功');
        }
        
        function toggleTask(taskId) {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = !task.completed;
                task.time = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
                saveTasks();
                renderTasks();
                
                showToast(task.completed ? '✅ 任务完成！' : '↩️ 任务恢复');
            }
        }
        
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
            localStorage.setItem('openclaw_universal_tasks', JSON.stringify(tasks));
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
            // 更新方法显示
            updateMethodDisplay();
            
            // 渲染任务
            renderTasks();
            
            // 设置自动同步（每60秒）
            setInterval(() => {
                if (currentMethod === 'api' || currentMethod === 'webhook') {
                    syncNow();
                }
            }, 60000);
            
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
            
            // 页面加载时自动同步一次
            setTimeout(syncNow, 1000);
        });
        
        console.log('OpenClaw待办通用版已加载');
        console.log('当前同步方式:', currentMethod);