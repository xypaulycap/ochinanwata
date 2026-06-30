const fs = require('fs');

const jsPath = 'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\js\\main.js';
let jsContent = fs.readFileSync(jsPath, 'utf8');

// The new file input script
const fileInputScript = `
// Handle File Upload UI Updates
document.addEventListener("DOMContentLoaded", () => {
  const fileInputs = document.querySelectorAll('input[type="file"]');
  fileInputs.forEach(input => {
    input.addEventListener('change', function(e) {
      const fileUploadDiv = this.closest('.file-upload');
      if (fileUploadDiv) {
        const pTag = fileUploadDiv.querySelector('p');
        if (pTag) {
          if (this.files && this.files.length > 0) {
            pTag.innerHTML = \`Selected File: <strong>\${this.files[0].name}</strong>\`;
          } else {
            pTag.innerHTML = \`Drag & Drop Your RFQ/Technical Document (PDF, Word) here or <strong>Browse</strong>\`;
          }
        }
      }
    });
  });
});
`;

// Only append if not already there
if (!jsContent.includes('Handle File Upload UI Updates')) {
  jsContent += fileInputScript;
}

// Modify the form reset logic in FormSubmit handler to also reset the UI
const oldReset = `        alert('RFQ Submitted Successfully!');
        form.reset();`;
const newReset = `        alert('RFQ Submitted Successfully!');
        form.reset();
        const fileUploadP = form.querySelector('.file-upload p');
        if (fileUploadP) {
          fileUploadP.innerHTML = \`Drag & Drop Your RFQ/Technical Document (PDF, Word) here or <strong>Browse</strong>\`;
        }`;

jsContent = jsContent.replace(oldReset, newReset);

fs.writeFileSync(jsPath, jsContent);
console.log('Fixed file input UI in main.js');
