#!/bin/bash

# OpenClaw待办清单应用启动脚本

echo "🚀 启动OpenClaw待办清单应用..."

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 未找到Node.js，请先安装Node.js"
    exit 1
fi

# 检查npm
if ! command -v npm &> /dev/null; then
    echo "❌ 未找到npm，请先安装npm"
    exit 1
fi

# 检查OpenClaw
if ! command -v openclaw &> /dev/null; then
    echo "⚠️  未找到OpenClaw命令，部分功能可能受限"
fi

# 进入工作目录
cd "$(dirname "$0")"

# 检查依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
    echo "✅ 依赖安装完成"
fi

# 检查是否已在运行
if lsof -i :3000 &> /dev/null; then
    echo "⚠️  端口3000已被占用"
    echo "正在尝试停止现有进程..."
    pkill -f "node todo-api.js"
    sleep 2
fi

# 启动服务器
echo "🌐 启动API服务器..."
node todo-api.js &

# 等待服务器启动
echo "⏳ 等待服务器启动..."
sleep 3

# 检查服务器状态
if curl -s http://localhost:3000/api/health > /dev/null; then
    echo "✅ 服务器启动成功！"
    echo ""
    echo "📱 访问地址："
    echo "   应用界面：http://localhost:3000/todo-app.html"
    echo "   API文档：http://localhost:3000/api/health"
    echo ""
    echo "📲 添加到iOS桌面："
    echo "   1. 在Safari中打开上述应用地址"
    echo "   2. 点击分享按钮（底部箭头）"
    echo "   3. 选择'添加到主屏幕'"
    echo "   4. 点击'添加'"
    echo ""
    echo "🛑 停止应用：按 Ctrl+C"
    echo ""
    
    # 保持脚本运行
    wait
else
    echo "❌ 服务器启动失败"
    exit 1
fi