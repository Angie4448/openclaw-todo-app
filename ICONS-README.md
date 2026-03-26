# 🎨 应用图标说明

## 为什么需要图标？
为了让你的OpenClaw待办应用在手机主屏幕上显示专业图标，需要提供两种尺寸的PNG图标。

## 所需图标文件
1. `icon-192.png` - 192×192像素
2. `icon-512.png` - 512×512像素

## 创建图标的方法

### 方法1：使用在线工具（推荐）
1. 访问 https://www.favicon-generator.org/
2. 上传你喜欢的图片
3. 下载192×192和512×512尺寸
4. 重命名并放入项目文件夹

### 方法2：使用设计工具
- **Figma**：免费设计工具
- **Canva**：在线设计平台
- **Photoshop**：专业设计

### 方法3：使用命令行（macOS）
```bash
# 创建简单图标（需要安装ImageMagick）
brew install imagemagick

# 创建192×192图标
convert -size 192x192 xc:#667eea -fill white -pointsize 64 -gravity center -draw "text 0,0 '📝'" icon-192.png

# 创建512×512图标  
convert -size 512x512 xc:#667eea -fill white -pointsize 170 -gravity center -draw "text 0,0 '📝'" icon-512.png
```

### 方法4：手动创建
1. 打开任何图片编辑软件
2. 创建192×192画布
3. 填充颜色：#667eea（蓝色渐变）
4. 添加白色文字：📝
5. 保存为PNG
6. 同样创建512×512版本

## 临时解决方案
如果没有图标，应用仍然可以工作，但在手机主屏幕上会显示网页截图作为图标。

## 部署后更新图标
1. 创建新图标文件
2. 替换旧的 `icon-192.png` 和 `icon-512.png`
3. 重新部署到Netlify

## 图标设计建议
- 使用简单明了的图案
- 确保在不同背景下清晰可见
- 保持一致的品牌颜色
- 测试在不同尺寸下的显示效果