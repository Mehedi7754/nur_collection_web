const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'assets', 'images');
const destDir = path.join(__dirname, 'public', 'assets', 'images');

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

const files = ['app_logo.png', 'slider_card1.png', 'slider_card2.png'];

files.forEach(file => {
    const srcFile = path.join(srcDir, file);
    const destFile = path.join(destDir, file);
    
    if (fs.existsSync(srcFile)) {
        try {
            fs.copyFileSync(srcFile, destFile);
            console.log(`Copied ${file} to ${destFile}`);
        } catch (err) {
            console.error(`Error copying ${file}:`, err);
        }
    } else {
        console.warn(`Source file ${srcFile} not found`);
    }
});
