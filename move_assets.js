const fs = require('fs');
const path = require('path');

function moveDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const files = fs.readdirSync(src);
  for (const file of files) {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);
    if (fs.lstatSync(srcPath).isDirectory()) {
      moveDir(srcPath, destPath);
    } else {
      fs.renameSync(srcPath, destPath);
    }
  }
}

try {
  const src = path.join(__dirname, 'assets');
  const dest = path.join(__dirname, 'public', 'assets');
  if (fs.existsSync(src)) {
    moveDir(src, dest);
    // Cleanup old empty folders
    fs.rmSync(src, { recursive: true, force: true });
    console.log('Successfully moved assets to public/assets');
  } else {
    console.log('Assets directory not found');
  }
} catch (err) {
  console.error('Error moving assets:', err);
}
