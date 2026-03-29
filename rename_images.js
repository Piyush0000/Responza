const fs = require('fs');
const path = require('path');

const base = 'd:\\blockchain_survey\\public\\images';
const files = [
  ['defi-banner.png.svg', 'defi-banner.svg'],
  ['nft-banner.png.svg', 'nft-banner.svg'],
  ['governance-banner.png.svg', 'governance-banner.svg']
];

files.forEach(([oldName, newName]) => {
  const oldPath = path.join(base, oldName);
  const newPath = path.join(base, newName);
  if (fs.existsSync(oldPath)) {
    fs.renameSync(oldPath, newPath);
    console.log(`Renamed ${oldName} to ${newName}`);
  } else {
    console.log(`${oldName} does not exist`);
  }
});
