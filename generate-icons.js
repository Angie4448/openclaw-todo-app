const { createCanvas } = require('canvas');

function generateIcon(size, filename) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  // 创建渐变背景
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  
  // 绘制圆形背景
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(size/2, size/2, size/2, 0, Math.PI * 2);
  ctx.fill();
  
  // 绘制图标文字
  ctx.fillStyle = 'white';
  ctx.font = `bold ${size/3}px -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('📝', size/2, size/2);
  
  // 保存文件
  const fs = require('fs');
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(filename, buffer);
  console.log(`✅ 生成图标: ${filename} (${size}×${size})`);
}

// 生成两种尺寸的图标
generateIcon(192, 'icon-192.png');
generateIcon(512, 'icon-512.png');

console.log('\n🎨 图标生成完成！');
console.log('📁 文件已保存到当前目录：');
console.log('   - icon-192.png (192×192)');
console.log('   - icon-512.png (512×512)');
console.log('\n📱 这些图标将用于：');
console.log('   - iOS主屏幕图标');
console.log('   - Android应用图标');
console.log('   - PWA应用图标');