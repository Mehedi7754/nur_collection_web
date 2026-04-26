const fs = require('fs');
const path = require('path');

function moveOrDelete(oldName, newName) {
  const oldPath = path.join(__dirname, oldName);
  const newPath = path.join(__dirname, newName);
  
  try {
    if (fs.existsSync(oldPath)) {
      if (fs.existsSync(newPath)) {
        fs.unlinkSync(oldPath);
        console.log(`Deleted existing ${oldName} as ${newName} already exists`);
      } else {
        fs.renameSync(oldPath, newPath);
        console.log(`Renamed ${oldName} to ${newName}`);
      }
    }
  } catch (err) {
    console.error(`Error processing ${oldName}:`, err.message);
  }
}

// 1. Resolve Import Shadowing
moveOrDelete('hooks/useCart.ts', 'hooks/useCart.ts.bak');
moveOrDelete('middleware.ts', 'middleware.ts.bak');

// 2. Structural Cleanup
// Note: [id is a directory
const malformedDir = 'app/orders/[id';
const backupDir = 'app/orders/backup_malformed';

try {
  if (fs.existsSync(path.join(__dirname, malformedDir))) {
    fs.renameSync(path.join(__dirname, malformedDir), path.join(__dirname, backupDir));
    console.log(`Moved malformed directory ${malformedDir} to ${backupDir}`);
  }
} catch (err) {
  console.error(`Error cleaning up malformed directory:`, err.message);
}
