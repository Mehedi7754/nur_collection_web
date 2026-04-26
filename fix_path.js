const fs = require('fs');
const path = require('path');

const oldPath = path.join(__dirname, 'app', 'orders', '[id');
const newPath = path.join(__dirname, 'app', 'orders', '[id]');

try {
    if (fs.existsSync(oldPath)) {
        fs.renameSync(oldPath, newPath);
        console.log('Successfully renamed directory');
    } else {
        console.log('Old path not found');
    }
} catch (err) {
    console.error('Error renaming:', err);
}
