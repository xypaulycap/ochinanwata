const fs = require('fs');

const filePaths = [
  'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\contact.html',
  'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\quote.html'
];

filePaths.forEach(path => {
  let content = fs.readFileSync(path, 'utf8');
  
  // Remove enctype="multipart/form-data"
  content = content.replace(/ enctype="multipart\/form-data"/g, '');

  // Hide or remove the file upload UI
  const fileUploadRegex = /<div class="file-upload"[^>]*>[\s\S]*?<\/div>/;
  content = content.replace(fileUploadRegex, '<!-- File uploads disabled for Formspree free tier -->');

  fs.writeFileSync(path, content);
});

console.log('Removed file uploads and multipart encoding');
