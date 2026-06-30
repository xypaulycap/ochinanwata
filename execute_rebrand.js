const fs = require('fs');
const path = require('path');

const directory = './';

// 1. Text Replacements
const textReplacements = [
  { from: /Prime Rig Ventures Limited/gi, to: 'Ochinanwata Energy Limited' },
  { from: /Prime Rig Ventures/gi, to: 'Ochinanwata Energy' },
  { from: /primerigventures\.com/gi, to: 'ochinanwataenergy.com' },
  { from: /primerigventureslimited\.jpeg/gi, to: 'ochinanwata_cert.jpeg' },
  { from: /primelogo\.png/gi, to: 'ochinanwata_logo.png' }
];

// 2. CSS Variable replacements for variables.css
const cssReplacements = [
  // Colors: Black, White, Yellow
  { from: /--color-primary:\s*#[0-9A-Fa-f]{6};/g, to: '--color-primary: #000000;' },
  { from: /--color-primary-light:\s*#[0-9A-Fa-f]{6};/g, to: '--color-primary-light: #1A1A1A;' },
  { from: /--color-secondary:\s*#[0-9A-Fa-f]{6};/g, to: '--color-secondary: #FFFFFF;' },
  { from: /--color-secondary-dark:\s*#[0-9A-Fa-f]{6};/g, to: '--color-secondary-dark: #E0E0E0;' },
  { from: /--color-accent:\s*#[0-9A-Fa-f]{6};/g, to: '--color-accent: #FFD700;' },
  { from: /--color-accent-hover:\s*#[0-9A-Fa-f]{6};/g, to: '--color-accent-hover: #E6C200;' },
  
  // Sharp Edges (No rounded corners)
  { from: /--radius-sm:\s*[0-9]+px;/g, to: '--radius-sm: 0px;' },
  { from: /--radius-md:\s*[0-9]+px;/g, to: '--radius-md: 0px;' },
  { from: /--radius-lg:\s*[0-9]+px;/g, to: '--radius-lg: 0px;' },
  
  // Dark, strong Box Shadows
  { from: /--shadow-sm:\s*0 4px [^;]+;/g, to: '--shadow-sm: 0 4px 10px rgba(0,0,0,0.5);' },
  { from: /--shadow-md:\s*0 10px [^;]+;/g, to: '--shadow-md: 0 10px 20px rgba(0,0,0,0.7);' },
  { from: /--shadow-lg:\s*0 20px [^;]+;/g, to: '--shadow-lg: 0 15px 35px rgba(0,0,0,0.9);' }
];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Apply text replacements
  if (filePath.endsWith('.html')) {
    textReplacements.forEach(rep => {
      content = content.replace(rep.from, rep.to);
    });
    
    // Also remove any hardcoded border-radius in inline HTML styles (except 50% for circles)
    content = content.replace(/border-radius:\s*(?!50%|var)[^;]+;/g, 'border-radius: 0;');
    
    // Convert inline rgba(10, 25, 47, X) background overlays to black overlays rgba(0, 0, 0, X)
    content = content.replace(/rgba\(10,\s*25,\s*47,/g, 'rgba(0, 0, 0,');
  }

  // Apply CSS replacements
  if (filePath.endsWith('.css')) {
    cssReplacements.forEach(rep => {
      content = content.replace(rep.from, rep.to);
    });
    // Remove border radius in CSS files (except 50% for circles)
    content = content.replace(/border-radius:\s*(?!50%|var)[^;]+;/g, 'border-radius: 0px;');
  }

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated: ${filePath}`);
  }
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach(file => {
    let fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git') {
        walkDir(fullPath);
      }
    } else {
      if (fullPath.endsWith('.html') || fullPath.endsWith('.css')) {
        processFile(fullPath);
      }
    }
  });
}

console.log('Starting Ochinanwata Energy Limited Rebrand...');
walkDir(directory);
console.log('Rebrand complete! Your site now has a sharp Black, White, and Yellow theme.');
