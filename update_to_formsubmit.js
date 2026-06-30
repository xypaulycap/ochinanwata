const fs = require('fs');

const filePaths = [
  'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\contact.html',
  'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\quote.html',
  'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\js\\main.js'
];

// Update HTML files
['c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\contact.html', 'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\quote.html'].forEach(path => {
  let content = fs.readFileSync(path, 'utf8');
  
  // Replace Formspree action with FormSubmit
  content = content.replace(
    /<form id="formspreeContact" action="https:\/\/formspree\.io\/f\/mlgywlrv" method="POST" enctype="multipart\/form-data">/g,
    '<form id="contactForm" action="https://formsubmit.co/info@ochinanwataenergy.com" method="POST" enctype="multipart/form-data">\n            <!-- Disable Captcha for smoother UX (optional, but good for AJAX) -->\n            <input type="hidden" name="_captcha" value="false">'
  );

  fs.writeFileSync(path, content);
});

// Update JS file
const jsPath = 'c:\\Users\\HP\\Desktop\\Eze\\ochinanwata\\js\\main.js';
let jsContent = fs.readFileSync(jsPath, 'utf8');

// Replace formspreeContact with contactForm
jsContent = jsContent.replace("getElementById('formspreeContact')", "getElementById('contactForm')");

// FormSubmit AJAX requires using the /ajax/ URL
jsContent = jsContent.replace("const response = await fetch(form.action, {", "const ajaxAction = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');\n      const response = await fetch(ajaxAction, {");

fs.writeFileSync(jsPath, jsContent);

console.log('Updated to FormSubmit');
