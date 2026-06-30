const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata';
const files = ['about.html', 'catalog.html', 'contact.html', 'hseq.html', 'index.html', 'index2.html', 'quote.html', 'services.html'];

files.forEach(file => {
    let filePath = path.join(dir, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Increase padding-top to account for the new taller header
        content = content.replace(/padding-top:\s*80px;/g, 'padding-top: 130px;');

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated padding-top in ${file}`);
    }
});
