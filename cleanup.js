const fs = require('fs');
const path = require('path');

function deleteFolderRecursive(directoryPath) {
  if (fs.existsSync(directoryPath)) {
    fs.readdirSync(directoryPath).forEach((file) => {
      const curPath = path.join(directoryPath, file);
      if (fs.lstatSync(curPath).isDirectory()) {
        deleteFolderRecursive(curPath);
      } else {
        fs.unlinkSync(curPath);
      }
    });
    fs.rmdirSync(directoryPath);
  }
}

try {
  const malformedPath = path.join(__dirname, 'app', 'orders', '[id');
  if (fs.existsSync(malformedPath)) {
    deleteFolderRecursive(malformedPath);
    console.log('Successfully deleted malformed directory');
  } else {
    console.log('Malformed directory already gone');
  }

  const legacyHook = path.join(__dirname, 'hooks', 'useCart.ts');
  if (fs.existsSync(legacyHook)) {
    fs.unlinkSync(legacyHook);
    console.log('Successfully deleted legacy hook');
  }
} catch (err) {
  console.error('Error during cleanup:', err);
}
