const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata';
const files = ['about.html', 'catalog.html', 'contact.html', 'hseq.html', 'index.html', 'index2.html', 'quote.html', 'services.html'];

const topBannerHTML = `
  <!-- Top Banner -->
  <div class="top-banner" style="background-color: var(--color-primary); color: var(--color-white); padding: 0.5rem 0; font-size: 0.9rem; border-bottom: 1px solid rgba(255,255,255,0.1);">
    <div class="container" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;">
      <div class="banner-contact" style="display: flex; gap: 1.5rem;">
        <span style="display: flex; align-items: center; gap: 0.3rem;"><span style="color: var(--color-accent);">📞</span> <a href="tel:+2349013785463" style="color: var(--color-white); text-decoration: none;">+234 9013 785 463</a></span>
        <span style="display: flex; align-items: center; gap: 0.3rem;"><span style="color: var(--color-accent);">✉️</span> <a href="mailto:info@ochinanwataenergy.com" style="color: var(--color-white); text-decoration: none;">info@ochinanwataenergy.com</a></span>
      </div>
      <div class="banner-rc" style="color: var(--color-accent); font-weight: 600;">
        <span>RC: 8697978</span>
      </div>
    </div>
  </div>`;

files.forEach(file => {
    let filePath = path.join(dir, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // 1. Replace address and phone
        content = content.replace(/12 Oba Market Rd,<br>\s*Benin City, Edo State, Nigeria/g, '52b Airport Road,<br>Benin City, Edo State, Nigeria');
        content = content.replace(/<a href="tel:\+2348034081759">\+234 803 408 1759<\/a>/g, '<a href="tel:+2349013785463">+234 9013 785 463</a>');
        
        // 2. Add top banner right after <body> tag
        if (!content.includes('<!-- Top Banner -->')) {
            content = content.replace(/<body>/g, `<body>\n${topBannerHTML}`);
        }

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${file}`);
    }
});
