// 引入所需模块
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 设置要转换的图片目录
const inputDir = path.join(__dirname, '../../test');

// 读取输入目录下的所有文件
fs.readdir(inputDir, (err, files) => {
  if (err) {
    console.error('读取输入目录失败:', err);
    return;
  }

  files.forEach(file => {
    const ext = path.extname(file).toLowerCase();
    if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
      const inputFile = path.join(inputDir, file);
      const outputFile = path.join(inputDir, path.basename(file, ext) + '.webp');
      sharp(inputFile)
        .webp({ quality: 80 })
        .toFile(outputFile)
        .then(() => {
          // 删除原图
          fs.unlink(inputFile, (err) => {
            if (err) {
              console.error(`${file} 删除原图失败:`, err);
            } else {
              console.log(`${file} 转换成功并已删除原图 -> ${path.basename(outputFile)}`);
            }
          });
        })
        .catch(err => {
          console.error(`${file} 转换失败:`, err);
        });
    }
  });
});
