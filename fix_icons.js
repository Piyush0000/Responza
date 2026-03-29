const fs = require('fs');
const path = require('path');

const srcDir = 'd:/blockchain_survey/src';

function getAllFiles(dir) {
  const results = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) results.push(...getAllFiles(full));
    else if (f.endsWith('.tsx') || f.endsWith('.ts')) results.push(full);
  }
  return results;
}

const files = getAllFiles(srcDir);
let changed = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes("from 'lucide-react'") || content.includes('from "lucide-react"')) {
    content = content
      .replace(/from 'lucide-react'/g, "from '@/components/ui/icons'")
      .replace(/from "lucide-react"/g, "from '@/components/ui/icons'");
    fs.writeFileSync(file, content);
    console.log('Updated: ' + file);
    changed++;
  }
}

console.log(`Done. Updated ${changed} files.`);
