#!/bin/bash

echo "🚀 推送代码到GitHub仓库"
echo "仓库地址: https://github.com/Angie4448/openclaw-todo-app.git"
echo ""

# 检查Git配置
echo "📋 检查Git配置..."
git config --get user.name
git config --get user.email
echo ""

# 检查远程仓库
echo "🔗 检查远程仓库..."
git remote -v
echo ""

# 尝试推送
echo "📤 尝试推送代码到GitHub..."
echo "如果提示输入用户名密码："
echo "1. 用户名: Angie4448"
echo "2. 密码: 使用GitHub Personal Access Token（不是登录密码）"
echo ""
echo "如何获取Token："
echo "1. 登录GitHub → 设置 → Developer settings"
echo "2. Personal access tokens → Tokens (classic)"
echo "3. 生成新Token，选择'repo'权限"
echo "4. 复制Token，在密码提示处粘贴"
echo ""

read -p "按回车键开始推送..." </dev/tty

# 尝试推送
if git push -u origin main; then
    echo ""
    echo "🎉 推送成功！"
    echo "✅ 代码已上传到GitHub"
    echo "🌐 访问: https://github.com/Angie4448/openclaw-todo-app"
    echo ""
    echo "🚀 下一步：部署到Netlify"
    echo "1. 访问 https://app.netlify.com"
    echo "2. 点击 'New site from Git'"
    echo "3. 选择GitHub，授权访问"
    echo "4. 选择 openclaw-todo-app 仓库"
    echo "5. 点击 'Deploy site'"
else
    echo ""
    echo "❌ 推送失败"
    echo "可能的原因："
    echo "1. 需要GitHub认证"
    echo "2. 网络连接问题"
    echo "3. 权限不足"
    echo ""
    echo "💡 解决方案："
    echo "1. 使用SSH密钥认证"
    echo "2. 使用GitHub Personal Access Token"
    echo "3. 使用GitHub Desktop客户端"
fi